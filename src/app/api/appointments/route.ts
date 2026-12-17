import { NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabase } from "@/lib/supabase/server";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { buildWhatsAppClickToChatUrl, renderWhatsAppTemplate } from "@/lib/whatsapp";

const appointmentSchema = z.object({
  patient_name: z.string().trim().min(2, "Please enter your full name").max(120),
  patient_phone: z.string().trim().min(6, "Please enter a valid phone number").max(30),
  treatment_id: z.string().uuid().optional().nullable(),
  doctor_id: z.string().uuid().optional().nullable(),
  preferred_date: z.string().min(4, "Please choose a preferred date"),
  preferred_time: z.string().min(2, "Please choose a preferred time"),
  message: z.string().max(1000).optional().nullable(),
});

// Simple in-memory IP rate limiting (5 submissions per 10 minutes per IP)
const rateMap = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateMap.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    rateMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateMap.set(ip, timestamps);
  return false;
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many appointment requests. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = appointmentSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid appointment details" },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const supabase = createAdminSupabase() || (await createServerSupabase());

    if (!supabase) {
      return NextResponse.json(
        { error: "Database is not configured yet. Please set Supabase environment variables." },
        { status: 503 }
      );
    }

    const [doctorRes, treatmentRes, settingsRes, whatsappRes] = await Promise.all([
      data.doctor_id
        ? supabase.from("doctors").select("id, name").eq("id", data.doctor_id).maybeSingle()
        : Promise.resolve({ data: null }),
      data.treatment_id
        ? supabase.from("treatments").select("id, name").eq("id", data.treatment_id).maybeSingle()
        : Promise.resolve({ data: null }),
      supabase.from("website_settings").select("clinic_name, whatsapp_number").limit(1).maybeSingle(),
      supabase.from("whatsapp_settings").select("*").limit(1).maybeSingle(),
    ]);

    const doctorName = doctorRes.data?.name || "Any Available Specialist";
    const treatmentName = treatmentRes.data?.name || "General Dental Consultation";
    const clinicName = settingsRes.data?.clinic_name || "MT Multi Speciality Dental Clinic";

    const { data: inserted, error: insertError } = await supabase
      .from("appointments")
      .insert({
        patient_name: data.patient_name,
        patient_phone: data.patient_phone,
        treatment_id: data.treatment_id || null,
        doctor_id: data.doctor_id || null,
        treatment_name_snapshot: treatmentName,
        doctor_name_snapshot: doctorName,
        preferred_date: data.preferred_date,
        preferred_time: data.preferred_time,
        message: data.message || null,
        status: "pending",
      })
      .select()
      .single();

    if (insertError) {
      console.error("Appointment insert error:", insertError);
      return NextResponse.json(
        { error: "Could not save appointment request. Please try again." },
        { status: 500 }
      );
    }

    const waSettings = whatsappRes.data;
    const targetPhone = waSettings?.whatsapp_number || settingsRes.data?.whatsapp_number;
    const templateText =
      waSettings?.default_appointment_message ||
      "Hello {{clinic_name}}, I would like to book an appointment.\nName: {{patient_name}}\nPhone: {{patient_phone}}\nTreatment: {{treatment_name}}\nDoctor: {{doctor_name}}\nDate: {{appointment_date}}\nTime: {{appointment_time}}";

    const renderedMessage = renderWhatsAppTemplate(templateText, {
      patient_name: data.patient_name,
      patient_phone: data.patient_phone,
      doctor_name: doctorName,
      treatment_name: treatmentName,
      appointment_date: data.preferred_date,
      appointment_time: data.preferred_time,
      clinic_name: clinicName,
    });

    const whatsappUrl =
      waSettings?.is_enabled !== false
        ? buildWhatsAppClickToChatUrl(targetPhone, renderedMessage)
        : null;

    // Optional WhatsApp Business Cloud API automated template send (server-side only)
    if (
      waSettings?.cloud_api_enabled &&
      waSettings?.default_template_name &&
      process.env.WHATSAPP_ACCESS_TOKEN &&
      process.env.WHATSAPP_PHONE_NUMBER_ID
    ) {
      try {
        const cleanPatientPhone = data.patient_phone.replace(/[^\d]/g, "");
        if (cleanPatientPhone.length >= 10) {
          await fetch(
            `https://graph.facebook.com/v20.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
            {
              method: "POST",
              headers: {
                Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                messaging_product: "whatsapp",
                to: cleanPatientPhone,
                type: "template",
                template: {
                  name: waSettings.default_template_name,
                  language: { code: "en" },
                },
              }),
            }
          );
        }
      } catch (cloudErr) {
        console.error("WhatsApp Cloud API non-blocking error:", cloudErr);
      }
    }

    return NextResponse.json({
      appointment: inserted,
      whatsappUrl,
      renderedMessage,
    });
  } catch (err) {
    console.error("Appointment API error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

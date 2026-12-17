export interface WhatsAppTemplateVariables {
  patient_name?: string;
  patient_phone?: string;
  doctor_name?: string;
  treatment_name?: string;
  appointment_date?: string;
  appointment_time?: string;
  clinic_name?: string;
}

export function renderWhatsAppTemplate(
  template: string,
  variables: WhatsAppTemplateVariables
): string {
  const map: Record<string, string> = {
    "{{patient_name}}": variables.patient_name || "Patient",
    "{{patient_phone}}": variables.patient_phone || "",
    "{{doctor_name}}": variables.doctor_name || "Any Available Specialist",
    "{{treatment_name}}": variables.treatment_name || "Dental Consultation",
    "{{appointment_date}}": variables.appointment_date || "",
    "{{appointment_time}}": variables.appointment_time || "",
    "{{clinic_name}}": variables.clinic_name || "MT Multi Speciality Dental Clinic",
  };

  let output = template;
  for (const [token, value] of Object.entries(map)) {
    output = output.split(token).join(value);
  }
  return output.trim();
}

export function sanitizeWhatsAppPhone(phone: string | null | undefined): string {
  if (!phone) return "";
  return phone.replace(/[^\d]/g, "");
}

export function buildWhatsAppClickToChatUrl(
  phone: string | null | undefined,
  message: string
): string | null {
  const cleanNumber = sanitizeWhatsAppPhone(phone);
  if (!cleanNumber) return null;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

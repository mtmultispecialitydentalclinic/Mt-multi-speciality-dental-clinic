export interface WhatsAppTemplateVariables {
  patient_name?: string;
  patient_phone?: string;
  patient_place?: string;
  doctor_name?: string;
  treatment_name?: string;
  appointment_date?: string;
  appointment_time?: string;
  message?: string;
  clinic_name?: string;
}

export const DEFAULT_WHATSAPP_BOOKING_TEMPLATE = `Hello {{clinic_name}}!

I have submitted an appointment booking request through your website. Here are my booking details:

*Appointment Details*

*Patient Name:* {{patient_name}}
*Contact Number:* {{patient_phone}}
*Place:* {{patient_place}}

*Treatment:* {{treatment_name}}
*Preferred Doctor:* {{doctor_name}}

*Preferred Date:* {{appointment_date}}
*Preferred Time:* {{appointment_time}}
*Message:* {{message}}

Please check the doctor's availability and confirm my appointment.

Thank you!`;

export function formatAppointmentDate(dateStr: string | null | undefined): string {
  if (!dateStr) return "";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) return dateStr;
  const [, y, m, d] = match;
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const monthName = months[Number(m) - 1];
  if (!monthName) return dateStr;
  return `${Number(d)} ${monthName} ${y}`;
}

export function renderWhatsAppTemplate(
  template: string,
  variables: WhatsAppTemplateVariables
): string {
  const map: Record<string, string> = {
    "{{patient_name}}": variables.patient_name || "Patient",
    "{{patient_phone}}": variables.patient_phone || "",
    "{{patient_place}}": variables.patient_place || "",
    "{{doctor_name}}": variables.doctor_name || "Any Available Specialist",
    "{{treatment_name}}": variables.treatment_name || "Dental Consultation",
    "{{appointment_date}}": variables.appointment_date || "",
    "{{appointment_time}}": variables.appointment_time || "",
    "{{message}}": variables.message || "",
    "{{clinic_name}}": variables.clinic_name || "MT Multi Speciality Dental Clinic",
  };

  let output = template;
  for (const [token, value] of Object.entries(map)) {
    output = output.split(token).join(value);
  }
  // Remove empty optional lines if Place or Message was not provided
  output = output
    .replace(/^\*?Place:\*?\s*$/gm, "")
    .replace(/^\*?Message:\*?\s*$/gm, "")
    .replace(/\n{3,}/g, "\n\n");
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

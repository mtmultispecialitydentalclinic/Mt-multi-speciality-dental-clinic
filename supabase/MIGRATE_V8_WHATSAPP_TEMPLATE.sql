-- MIGRATE_V8_WHATSAPP_TEMPLATE.sql: Update default WhatsApp booking message template (no emojis, includes Additional Message)
-- Run this in Supabase SQL Editor.

UPDATE public.whatsapp_settings
SET default_appointment_message = E'Hello {{clinic_name}}!\n\nI have submitted an appointment booking request through your website. Here are my booking details:\n\n*Appointment Details*\n\n*Patient Name:* {{patient_name}}\n*Contact Number:* {{patient_phone}}\n*Place:* {{patient_place}}\n\n*Treatment:* {{treatment_name}}\n*Preferred Doctor:* {{doctor_name}}\n\n*Preferred Date:* {{appointment_date}}\n*Preferred Time:* {{appointment_time}}\n*Message:* {{message}}\n\nPlease check the doctor\'s availability and confirm my appointment.\n\nThank you!';

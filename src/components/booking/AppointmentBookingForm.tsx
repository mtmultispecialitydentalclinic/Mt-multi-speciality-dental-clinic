"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, CheckCircle2, Clock, MessageCircle, Stethoscope, User } from "lucide-react";
import { DentixButton, DENTIX_EASE } from "@/components/ui/MotionPrimitives";
import type { Doctor, Treatment, WhatsAppSettings } from "@/types/database";

interface AppointmentBookingFormProps {
  doctors: Doctor[];
  treatments: Treatment[];
  whatsapp: WhatsAppSettings;
  clinicName: string;
  initialDoctorId?: string;
  initialTreatmentId?: string;
}

const TIME_SLOTS = [
  "09:30 AM",
  "10:30 AM",
  "11:30 AM",
  "12:30 PM",
  "02:30 PM",
  "04:00 PM",
  "05:30 PM",
  "07:00 PM",
];

export function AppointmentBookingForm({
  doctors,
  treatments,
  whatsapp,
  clinicName,
  initialDoctorId = "",
  initialTreatmentId = "",
}: AppointmentBookingFormProps) {
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [treatmentId, setTreatmentId] = useState(initialTreatmentId);
  const [doctorId, setDoctorId] = useState(initialDoctorId);
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    whatsappUrl: string | null;
    renderedMessage: string;
  } | null>(null);

  const selectedDoctor = doctors.find((d) => d.id === doctorId);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patient_name: patientName,
          patient_phone: patientPhone,
          treatment_id: treatmentId || null,
          doctor_id: doctorId || null,
          preferred_date: preferredDate,
          preferred_time: preferredTime,
          message: message || null,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit appointment request.");
        setSubmitting(false);
        return;
      }

      setSuccessData({
        whatsappUrl: data.whatsappUrl || null,
        renderedMessage: data.renderedMessage || "",
      });

      if (data.whatsappUrl) {
        window.open(data.whatsappUrl, "_blank", "noopener,noreferrer");
      }
    } catch {
      setError("Network error while submitting your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (successData) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: DENTIX_EASE }}
        className="rounded-3xl bg-white border border-[#E5E8EC] p-8 sm:p-10 shadow-sm text-center space-y-6"
      >
        <div className="w-16 h-16 rounded-full bg-[#F3FCE3] border border-[#A8E62D] mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-[#5A8F00]" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-[#1F2428]">
            Appointment Request Received
          </h3>
          <p className="text-[#5C6570] max-w-md mx-auto text-sm leading-relaxed">
            Thank you, <span className="font-semibold text-[#1F2428]">{patientName}</span>.
            Your request with {clinicName} has been saved.
          </p>
        </div>

        {successData.whatsappUrl && (
          <div className="pt-2 flex flex-col items-center gap-3">
            <DentixButton
              href={successData.whatsappUrl}
              external
              variant="olive"
              size="lg"
              icon={<MessageCircle className="w-4 h-4" />}
            >
              {whatsapp.cta_label || "Continue on WhatsApp"}
            </DentixButton>
            <p className="text-xs text-[#5C6570]">
              If WhatsApp did not open automatically, click the button above.
            </p>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setSuccessData(null);
            setPatientName("");
            setPatientPhone("");
            setMessage("");
          }}
          className="text-sm font-semibold text-[#29B6D8] hover:underline"
        >
          Book another appointment
        </button>
      </motion.div>
    );
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white border border-[#E5E8EC] p-6 sm:p-10 shadow-[0_14px_40px_rgba(20,23,26,0.05)] space-y-6"
    >
      <div className="space-y-1">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#F3FCE3] text-[#5A8F00]">
          Online Appointment Request
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#1F2428] tracking-tight">
          Reserve Your Consultation
        </h2>
        {selectedDoctor && (
          <p className="text-sm text-[#5C6570]">
            Booking with <span className="font-semibold text-[#1F2428]">{selectedDoctor.name}</span>{" "}
            ({selectedDoctor.specialization})
          </p>
        )}
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <label className="block space-y-2">
          <span className="text-sm font-semibold text-[#1F2428] flex items-center gap-2">
            <User className="w-4 h-4 text-[#5A8F00]" />
            Patient Name *
          </span>
          <input
            type="text"
            required
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-4 py-3.5 rounded-2xl bg-[#F5F6F7] border border-[#E5E8EC] text-[#1F2428] placeholder:text-[#5C6570]/60 focus:outline-none focus:border-[#A8E62D] focus:bg-white transition-colors"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-semibold text-[#1F2428] flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-[#5A8F00]" />
            Mobile / WhatsApp Number *
          </span>
          <input
            type="tel"
            required
            value={patientPhone}
            onChange={(e) => setPatientPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full px-4 py-3.5 rounded-2xl bg-[#F5F6F7] border border-[#E5E8EC] text-[#1F2428] placeholder:text-[#5C6570]/60 focus:outline-none focus:border-[#A8E62D] focus:bg-white transition-colors"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-semibold text-[#1F2428] flex items-center gap-2">
            <Stethoscope className="w-4 h-4 text-[#5A8F00]" />
            Select Treatment
          </span>
          <select
            value={treatmentId}
            onChange={(e) => setTreatmentId(e.target.value)}
            className="w-full px-4 py-3.5 rounded-2xl bg-[#F5F6F7] border border-[#E5E8EC] text-[#1F2428] focus:outline-none focus:border-[#A8E62D] focus:bg-white transition-colors"
          >
            <option value="">General Consultation</option>
            {treatments.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-semibold text-[#1F2428] flex items-center gap-2">
            <User className="w-4 h-4 text-[#29B6D8]" />
            Select Doctor
          </span>
          <select
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            className="w-full px-4 py-3.5 rounded-2xl bg-[#F5F6F7] border border-[#E5E8EC] text-[#1F2428] focus:outline-none focus:border-[#A8E62D] focus:bg-white transition-colors"
          >
            <option value="">Any Available Specialist</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} — {d.specialization}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-semibold text-[#1F2428] flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#5A8F00]" />
            Preferred Date *
          </span>
          <input
            type="date"
            required
            min={today}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full px-4 py-3.5 rounded-2xl bg-[#F5F6F7] border border-[#E5E8EC] text-[#1F2428] focus:outline-none focus:border-[#A8E62D] focus:bg-white transition-colors"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-semibold text-[#1F2428] flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#5A8F00]" />
            Preferred Time *
          </span>
          <select
            required
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full px-4 py-3.5 rounded-2xl bg-[#F5F6F7] border border-[#E5E8EC] text-[#1F2428] focus:outline-none focus:border-[#A8E62D] focus:bg-white transition-colors"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-semibold text-[#1F2428]">
          Additional Message (Optional)
        </span>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Briefly describe your dental concern or preferred timing..."
          className="w-full px-4 py-3.5 rounded-2xl bg-[#F5F6F7] border border-[#E5E8EC] text-[#1F2428] placeholder:text-[#5C6570]/60 focus:outline-none focus:border-[#A8E62D] focus:bg-white transition-colors resize-none"
        />
      </label>

      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
        <DentixButton
          type="submit"
          variant="olive"
          size="lg"
          disabled={submitting}
          className="w-full sm:w-auto"
        >
          {submitting ? "Submitting Request..." : "Confirm & Open WhatsApp"}
        </DentixButton>
        <p className="text-xs text-[#5C6570]">
          Your appointment request is saved securely and opens WhatsApp for quick confirmation.
        </p>
      </div>
    </form>
  );
}

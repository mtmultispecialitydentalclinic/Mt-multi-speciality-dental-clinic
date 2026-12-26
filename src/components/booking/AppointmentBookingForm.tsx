"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, CheckCircle2, Clock, MapPin, MessageCircle, Stethoscope, User } from "lucide-react";
import { DentixButton, DENTIX_EASE } from "@/components/ui/MotionPrimitives";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { CustomDatePicker } from "@/components/ui/CustomDatePicker";
import type { Doctor, Treatment, WhatsAppSettings } from "@/types/database";

interface AppointmentBookingFormProps {
  doctors: Doctor[];
  treatments: Treatment[];
  whatsapp: WhatsAppSettings;
  clinicName: string;
  initialDoctorId?: string;
  initialTreatmentId?: string;
}

const TIME_SLOTS = ["Morning", "Afternoon", "Evening"] as const;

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
  const [patientPlace, setPatientPlace] = useState("");
  const [selectedTreatmentIds, setSelectedTreatmentIds] = useState<string[]>(
    initialTreatmentId ? [initialTreatmentId] : []
  );
  const [doctorId, setDoctorId] = useState(initialDoctorId);
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState<string>(TIME_SLOTS[0]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setSelectedTreatmentIds(initialTreatmentId ? [initialTreatmentId] : []);
    setSuccessData(null);
    setError(null);
  }, [initialTreatmentId]);

  useEffect(() => {
    setDoctorId(initialDoctorId);
    setSuccessData(null);
    setError(null);
  }, [initialDoctorId]);

  useEffect(() => {
    if (initialTreatmentId || initialDoctorId || window.location.hash === "#booking-form") {
      const el = document.getElementById("booking-form");
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      }
    }
  }, [initialTreatmentId, initialDoctorId]);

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
          patient_place: patientPlace || null,
          treatment_id: selectedTreatmentIds[0] || null,
          treatment_ids: selectedTreatmentIds,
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
            setPatientPlace("");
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
    <form onSubmit={handleSubmit} className="space-y-5">
      {selectedDoctor && (
        <p className="text-sm text-[#5C6570]">
          Booking with <span className="font-semibold text-[#1F2428]">{selectedDoctor.name}</span>{" "}
          ({selectedDoctor.specialization})
        </p>
      )}

      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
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
            placeholder="Enter mobile number"
            className="w-full px-4 py-3.5 rounded-2xl bg-[#F5F6F7] border border-[#E5E8EC] text-[#1F2428] placeholder:text-[#5C6570]/60 focus:outline-none focus:border-[#A8E62D] focus:bg-white transition-colors"
          />
        </label>

        <label className="block space-y-2 sm:col-span-2">
          <span className="text-sm font-semibold text-[#1F2428] flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#5A8F00]" />
            Place / Location
          </span>
          <input
            type="text"
            value={patientPlace}
            onChange={(e) => setPatientPlace(e.target.value)}
            placeholder="Enter your city or place"
            className="w-full px-4 py-3.5 rounded-2xl bg-[#F5F6F7] border border-[#E5E8EC] text-[#1F2428] placeholder:text-[#5C6570]/60 focus:outline-none focus:border-[#A8E62D] focus:bg-white transition-colors"
          />
        </label>

        <div className="block space-y-2">
          <span className="text-sm font-semibold text-[#1F2428] flex items-center gap-2">
            <Stethoscope className="w-4 h-4 text-[#5A8F00]" />
            Select Treatment(s)
          </span>
          <CustomSelect
            value=""
            placeholder={
              selectedTreatmentIds.length === 0
                ? "General Consultation (or + add services)"
                : "+ Add another service..."
            }
            onChange={(id) => {
              if (!id) return;
              if (!selectedTreatmentIds.includes(id)) {
                setSelectedTreatmentIds((prev) => [...prev, id]);
              }
            }}
            options={treatments
              .filter((t) => !selectedTreatmentIds.includes(t.id))
              .map((t) => ({ value: t.id, label: t.name }))}
          />
          {selectedTreatmentIds.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {selectedTreatmentIds.map((id) => {
                const tr = treatments.find((t) => t.id === id);
                if (!tr) return null;
                return (
                  <span
                    key={id}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4FBE3] border border-[#C7EF54] text-xs font-semibold text-[#181C12]"
                  >
                    <span>{tr.name}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedTreatmentIds((prev) => prev.filter((item) => item !== id))
                      }
                      aria-label={`Remove ${tr.name}`}
                      className="text-[#4A5E00] hover:text-red-600 font-bold leading-none"
                    >
                      ×
                    </button>
                  </span>
                );
              })}
            </div>
          )}
        </div>

        <div className="block space-y-2">
          <span className="text-sm font-semibold text-[#1F2428] flex items-center gap-2">
            <User className="w-4 h-4 text-[#29B6D8]" />
            Select Doctor
          </span>
          <CustomSelect
            value={doctorId}
            onChange={setDoctorId}
            placeholder="Any Available Specialist"
            options={[
              { value: "", label: "Any Available Specialist" },
              ...doctors.map((d) => ({
                value: d.id,
                label: `${d.name} — ${d.specialization}`,
              })),
            ]}
          />
        </div>

        <div className="block space-y-2">
          <span className="text-sm font-semibold text-[#1F2428] flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#5A8F00]" />
            Preferred Date *
          </span>
          <CustomDatePicker
            required
            minDate={today}
            value={preferredDate}
            onChange={setPreferredDate}
            placeholder="DD/MM/YYYY or pick date"
          />
        </div>

        <div className="block space-y-2">
          <span className="text-sm font-semibold text-[#1F2428] flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#5A8F00]" />
            Preferred Time *
          </span>
          <div className="grid grid-cols-3 gap-2.5">
            {TIME_SLOTS.map((slot) => {
              const selected = preferredTime === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setPreferredTime(slot)}
                  aria-pressed={selected}
                  className={`px-3 py-3.5 rounded-2xl text-sm font-semibold border transition-all ${
                    selected
                      ? "bg-[#C7EF54] border-[#B3DC3E] text-[#181C12] shadow-xs"
                      : "bg-[#F5F6F7] border-[#E5E8EC] text-[#5C6570] hover:border-[#C7EF54] hover:text-[#181C12]"
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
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

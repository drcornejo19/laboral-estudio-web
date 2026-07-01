"use client";

import { FormEvent, useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { consultationTypes } from "@/data/services";
import {
  buildWhatsAppUrl,
  consultationFormMessage,
} from "@/lib/whatsapp";
import type { ConsultationFormData } from "@/types/content";

type FormErrors = Partial<Record<keyof ConsultationFormData, string>>;

function normalizeFormData({
  name,
  phone,
  type,
  message,
}: ConsultationFormData): ConsultationFormData {
  return {
    name: name.trim(),
    phone: phone.trim(),
    type: type.trim(),
    message: message.trim(),
  };
}

function validateFormData({
  name,
  phone,
  message,
}: ConsultationFormData): FormErrors {
  const errors: FormErrors = {};
  const phoneDigits = phone.replace(/\D/g, "");

  if (name.length === 0) {
    errors.name = "Ingresa tu nombre.";
  }

  if (phoneDigits.length < 6) {
    errors.phone = "Ingresá un teléfono válido para responderte.";
  }

  if (message.length === 0) {
    errors.message = "Contanos brevemente tu situación laboral.";
  }

  return errors;
}

function hasErrors(errors: FormErrors) {
  return Object.values(errors).some(Boolean);
}

function removeFieldError(errors: FormErrors, field: keyof ConsultationFormData) {
  const nextErrors = { ...errors };
  delete nextErrors[field];

  return nextErrors;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [type, setType] = useState<string>(consultationTypes[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = normalizeFormData({
      name,
      phone,
      type,
      message,
    });
    const formErrors = validateFormData(formData);

    setErrors(formErrors);

    if (hasErrors(formErrors)) {
      return;
    }

    window.open(
      buildWhatsAppUrl(consultationFormMessage(formData)),
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form
      className="premium-card p-6 sm:p-8"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="mb-6">
        <h3 className="font-serif-display text-2xl text-[#211437]">
          Revisar mi caso
        </h3>
        <p className="mt-2 text-sm leading-6 text-[#6f6579]">
          Completá tus datos y se abre WhatsApp con la consulta lista para
          enviar.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-[#211437]">
          Nombre
          <input
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-invalid={Boolean(errors.name)}
            className="form-control border border-[#211437]/15 bg-[#fbfaf7] px-4 py-3 text-base font-normal outline-none transition focus:border-[#6a4388]"
            id="name"
            maxLength={80}
            name="name"
            onChange={(event) => {
              setName(event.target.value);
              setErrors((current) => removeFieldError(current, "name"));
            }}
            placeholder="Tu nombre"
            required
            type="text"
            value={name}
          />
          {errors.name ? (
            <span className="text-sm font-normal text-red-700" id="name-error">
              {errors.name}
            </span>
          ) : null}
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#211437]">
          Teléfono
          <input
            aria-describedby={errors.phone ? "phone-error" : undefined}
            aria-invalid={Boolean(errors.phone)}
            className="form-control border border-[#211437]/15 bg-[#fbfaf7] px-4 py-3 text-base font-normal outline-none transition focus:border-[#6a4388]"
            id="phone"
            inputMode="tel"
            maxLength={30}
            name="phone"
            onChange={(event) => {
              setPhone(event.target.value);
              setErrors((current) => removeFieldError(current, "phone"));
            }}
          placeholder="Tu teléfono"
            required
            type="tel"
            value={phone}
          />
          {errors.phone ? (
            <span className="text-sm font-normal text-red-700" id="phone-error">
              {errors.phone}
            </span>
          ) : null}
        </label>
      </div>

      <label className="mt-5 grid gap-2 text-sm font-semibold text-[#211437]">
        Tipo de consulta
        <select
          className="form-control border border-[#211437]/15 bg-[#fbfaf7] px-4 py-3 text-base font-normal outline-none transition focus:border-[#6a4388]"
          id="consultation-type"
          name="consultation-type"
          onChange={(event) => setType(event.target.value)}
          value={type}
        >
          {consultationTypes.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>

      <label className="mt-5 grid gap-2 text-sm font-semibold text-[#211437]">
        Mensaje
        <textarea
          aria-describedby={errors.message ? "message-error" : undefined}
          aria-invalid={Boolean(errors.message)}
          className="form-control min-h-32 resize-y border border-[#211437]/15 bg-[#fbfaf7] px-4 py-3 text-base font-normal outline-none transition focus:border-[#6a4388]"
          id="message"
          maxLength={700}
          name="message"
          onChange={(event) => {
            setMessage(event.target.value);
            setErrors((current) => removeFieldError(current, "message"));
          }}
          placeholder="Contanos brevemente tu situación"
          required
          value={message}
        />
        {errors.message ? (
          <span className="text-sm font-normal text-red-700" id="message-error">
            {errors.message}
          </span>
        ) : null}
      </label>

      {hasErrors(errors) ? (
        <p className="mt-5 text-sm text-red-700" role="alert">
          Revisa los campos marcados antes de enviar la consulta.
        </p>
      ) : null}

      <button
        className="secondary-cta mt-6 inline-flex w-full items-center justify-center gap-3 bg-[#211437] px-6 py-4 text-sm font-bold uppercase tracking-[0.08em] text-white transition hover:bg-[#5f3b80] sm:w-auto"
        type="submit"
      >
        <Send className="size-4" />
        Enviar consulta
      </button>

      <p className="mt-4 flex items-center gap-2 text-sm text-[#6f6579]">
        <MessageCircle className="size-4 text-[#6a4388]" />
        El formulario abre WhatsApp con el mensaje listo para enviar.
      </p>
    </form>
  );
}

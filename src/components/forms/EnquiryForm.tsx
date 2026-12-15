"use client";

import { useState, type FormEvent } from "react";
import FormField, { formInputClassName } from "@/components/ui/FormField";
import { HelpIcon } from "@/components/ui/icons";
import SelectField from "@/components/ui/SelectField";
import type { Translations } from "@/translations/get-translations";
import { sendEnquiry } from "@/utils/send-enquiry";

type FormStatus = "waiting" | "sending" | "sent" | "failed";

export type ServiceOption = {
  /** Written into the email we receive. */
  value: string;
  /** Shown to the visitor in their language. */
  label: string;
  /** Small picture of the pest, shown next to the name in the list. */
  imagePath?: string;
};

type EnquiryFormProps = {
  labels: Translations["contactPage"]["form"];
  serviceOptions: ServiceOption[];
};

/** Form where visitors leave their name, phone and need. It arrives in our email. */
export default function EnquiryForm({ labels, serviceOptions }: EnquiryFormProps) {
  const [status, setStatus] = useState<FormStatus>("waiting");
  const [selectedService, setSelectedService] = useState("");
  const allServiceOptions = [
    ...serviceOptions,
    { value: "Not sure / Other", label: labels.otherServiceOption, icon: <HelpIcon width={22} height={22} /> },
  ];

  async function submitEnquiryForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    // Real visitors never see this hidden box. Only spam robots tick it, so we quietly ignore them.
    const isSpamRobot = Boolean(formData.get("botcheck"));
    if (isSpamRobot) {
      setStatus("sent");
      return;
    }

    setStatus("sending");

    const wasSent = await sendEnquiry({
      name: String(formData.get("name")),
      phone: String(formData.get("phone")),
      service: String(formData.get("service")),
      message: String(formData.get("message")),
    });

    if (wasSent) {
      form.reset();
      setSelectedService("");
    }
    setStatus(wasSent ? "sent" : "failed");
  }

  return (
    <form onSubmit={submitEnquiryForm} className="space-y-4">
      <FormField label={labels.nameLabel} inputId="enquiry-name">
        <input
          id="enquiry-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className={formInputClassName}
        />
      </FormField>

      <FormField label={labels.phoneLabel} inputId="enquiry-phone">
        <input
          id="enquiry-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          required
          autoComplete="tel"
          className={formInputClassName}
        />
      </FormField>

      <FormField label={labels.serviceLabel} inputId="enquiry-service">
        <SelectField
          id="enquiry-service"
          name="service"
          isRequired
          options={allServiceOptions}
          value={selectedService}
          onChange={setSelectedService}
          placeholder={labels.servicePlaceholder}
        />
      </FormField>

      <FormField label={labels.messageLabel} inputId="enquiry-message">
        <textarea id="enquiry-message" name="message" rows={4} className={formInputClassName} />
      </FormField>

      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-xl bg-linear-to-r from-brand-600 to-brand-700 px-5 py-3.5 font-semibold text-white shadow-md shadow-brand-700/30 transition duration-300 ease-smooth hover:-translate-y-0.5 hover:shadow-lift active:translate-y-0 active:scale-[0.98] disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {status === "sending" ? labels.sendingButton : labels.submitButton}
      </button>

      {status === "sent" && (
        <p role="status" className="rounded-lg bg-brand-50 p-4 text-brand-800">
          {labels.successMessage}
        </p>
      )}
      {status === "failed" && (
        <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-800">
          {labels.errorMessage}
        </p>
      )}
    </form>
  );
}

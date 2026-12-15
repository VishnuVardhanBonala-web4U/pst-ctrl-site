"use client";

import { useState, type FormEvent } from "react";
import type { ServiceOption } from "@/components/forms/EnquiryForm";
import FormField, { formInputClassName } from "@/components/ui/FormField";
import { HelpIcon, WhatsAppIcon } from "@/components/ui/icons";
import SelectField from "@/components/ui/SelectField";
import type { Translations } from "@/translations/get-translations";
import { getWhatsAppLink } from "@/utils/contact-links";

type WhatsAppEnquiryFormProps = {
  /** Texts shared with the email form (name, service, message). */
  labels: Translations["contactPage"]["form"];
  /** Texts only this form needs. */
  whatsAppLabels: Translations["contactPage"]["whatsAppForm"];
  serviceOptions: ServiceOption[];
};

/** Written in the message when the visitor leaves the details empty. */
const EMPTY_DETAILS_TEXT = "-";

type Answers = {
  name: string;
  city: string;
  service: string;
  propertyType: string;
  area: string;
  floors: string;
  rooms: string;
  time: string;
  details: string;
};

/** Puts the visitor's answers into the ready-made message. Every {placeholder} is replaced; empty answers show a dash. */
function buildMessage(messageTemplate: string, answers: Answers): string {
  return Object.entries(answers).reduce(
    (message, [key, answer]) => message.replace(`{${key}}`, answer || EMPTY_DETAILS_TEXT),
    messageTemplate,
  );
}

function SelectBox({ id, name, options, placeholder }: { id: string; name: string; options: string[]; placeholder: string }) {
  return (
    <select id={id} name={name} required defaultValue="" className={formInputClassName}>
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

/**
 * Form that needs no server and no email: the answers become a WhatsApp message to us.
 * WhatsApp opens with the message typed in, and the visitor only has to press send.
 */
export default function WhatsAppEnquiryForm({ labels, whatsAppLabels, serviceOptions }: WhatsAppEnquiryFormProps) {
  const [selectedService, setSelectedService] = useState("");
  const [wasWhatsAppOpened, setWasWhatsAppOpened] = useState(false);
  const allServiceOptions = [
    ...serviceOptions,
    { value: "Not sure / Other", label: labels.otherServiceOption, icon: <HelpIcon width={22} height={22} /> },
  ];

  function openWhatsAppWithMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const message = buildMessage(whatsAppLabels.messageTemplate, {
      name: String(formData.get("name")).trim(),
      city: String(formData.get("city")).trim(),
      service: selectedService,
      propertyType: String(formData.get("propertyType")),
      area: String(formData.get("area")).trim(),
      floors: String(formData.get("floors")),
      rooms: String(formData.get("rooms")),
      time: String(formData.get("time")).trim(),
      details: String(formData.get("details")).trim(),
    });

    // Counted in Google Analytics together with the other WhatsApp taps (only when analytics is switched on).
    window.gtag?.("event", "whatsapp_click", { page_path: window.location.pathname });

    window.open(getWhatsAppLink(message), "_blank", "noopener,noreferrer");
    setWasWhatsAppOpened(true);
  }

  return (
    <form onSubmit={openWhatsAppWithMessage} className="space-y-4">
      <FormField label={labels.nameLabel} inputId="whatsapp-name">
        <input id="whatsapp-name" name="name" type="text" required autoComplete="name" className={formInputClassName} />
      </FormField>

      <FormField label={whatsAppLabels.cityLabel} inputId="whatsapp-city">
        <input
          id="whatsapp-city"
          name="city"
          type="text"
          required
          autoComplete="address-level2"
          className={formInputClassName}
        />
      </FormField>

      <FormField label={labels.serviceLabel} inputId="whatsapp-service">
        <SelectField
          id="whatsapp-service"
          name="service"
          isRequired
          options={allServiceOptions}
          value={selectedService}
          onChange={setSelectedService}
          placeholder={labels.servicePlaceholder}
        />
      </FormField>

      <FormField label={whatsAppLabels.propertyTypeLabel} inputId="whatsapp-property">
        <SelectBox id="whatsapp-property" name="propertyType" options={whatsAppLabels.propertyTypes} placeholder={whatsAppLabels.selectPlaceholder} />
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label={whatsAppLabels.areaLabel} inputId="whatsapp-area">
          <input
            id="whatsapp-area"
            name="area"
            type="number"
            inputMode="numeric"
            min={1}
            required
            placeholder={whatsAppLabels.areaPlaceholder}
            className={formInputClassName}
          />
        </FormField>
        <FormField label={whatsAppLabels.floorsLabel} inputId="whatsapp-floors">
          <SelectBox id="whatsapp-floors" name="floors" options={whatsAppLabels.floorOptions} placeholder={whatsAppLabels.selectPlaceholder} />
        </FormField>
      </div>

      <FormField label={whatsAppLabels.roomsLabel} inputId="whatsapp-rooms">
        <SelectBox id="whatsapp-rooms" name="rooms" options={whatsAppLabels.roomOptions} placeholder={whatsAppLabels.selectPlaceholder} />
      </FormField>

      <FormField label={whatsAppLabels.timeLabel} inputId="whatsapp-time">
        <input id="whatsapp-time" name="time" type="text" placeholder={whatsAppLabels.timePlaceholder} className={formInputClassName} />
      </FormField>

      <FormField label={labels.messageLabel} inputId="whatsapp-details">
        <textarea id="whatsapp-details" name="details" rows={3} className={formInputClassName} />
      </FormField>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 font-semibold text-white shadow-md shadow-emerald-800/30 transition duration-300 ease-smooth hover:-translate-y-0.5 hover:bg-emerald-800 hover:shadow-lift active:translate-y-0 active:scale-[0.98]"
      >
        <WhatsAppIcon width={22} height={22} />
        {whatsAppLabels.submitButton}
      </button>

      <p role="status" className={`text-center text-sm ${wasWhatsAppOpened ? "font-semibold text-emerald-800" : "text-zinc-500"}`}>
        {wasWhatsAppOpened ? whatsAppLabels.openedMessage : whatsAppLabels.hint}
      </p>
    </form>
  );
}

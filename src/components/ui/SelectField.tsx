"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import Image from "next/image";
import { formInputClassName } from "@/components/ui/FormField";
import { CheckIcon, ChevronDownIcon } from "@/components/ui/icons";

export type SelectOption = {
  /** Sent with the form. */
  value: string;
  /** Shown to the visitor in their language. */
  label: string;
  /** Small picture shown next to the name, so visitors recognise the option without knowing its exact name. */
  imagePath?: string;
  /** Used instead of the picture for options that have none (for example "Not sure"). */
  icon?: ReactNode;
};

type OptionPictureProps = {
  option: SelectOption;
  /** Picture size in pixels. */
  sizeInPixels: number;
};

/** The small picture (or icon) in front of an option. Shows nothing if the option has neither. */
function OptionPicture({ option, sizeInPixels }: OptionPictureProps) {
  if (option.imagePath) {
    return (
      <Image
        src={option.imagePath}
        alt=""
        width={sizeInPixels * 2}
        height={sizeInPixels * 2}
        style={{ width: sizeInPixels, height: sizeInPixels }}
        className="shrink-0 rounded-lg object-cover"
      />
    );
  }

  if (option.icon) {
    return (
      <span
        aria-hidden="true"
        style={{ width: sizeInPixels, height: sizeInPixels }}
        className="flex shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700"
      >
        {option.icon}
      </span>
    );
  }

  return null;
}

type SelectFieldProps = {
  /** Must match the `inputId` of the FormField around it, so clicking the label opens the list. */
  id: string;
  /** Name of the value inside the submitted form. */
  name: string;
  options: SelectOption[];
  value: string;
  onChange: (newValue: string) => void;
  /** Grey text shown until something is chosen. */
  placeholder: string;
  isRequired?: boolean;
};

/** Drop-down list that matches our design. Works inside a normal form, like a plain select. */
export default function SelectField({
  id,
  name,
  options,
  value,
  onChange,
  placeholder,
  isRequired = false,
}: SelectFieldProps) {
  const [isListOpen, setIsListOpen] = useState(false);
  const fieldRef = useRef<HTMLDivElement>(null);
  const chosenOption = options.find((option) => option.value === value);

  // Tapping anywhere else, or pressing Escape, closes the list.
  useEffect(() => {
    if (!isListOpen) return;

    function closeListWhenClickedOutside(event: MouseEvent | TouchEvent) {
      if (!fieldRef.current?.contains(event.target as Node)) setIsListOpen(false);
    }

    function closeListOnEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") setIsListOpen(false);
    }

    document.addEventListener("mousedown", closeListWhenClickedOutside);
    document.addEventListener("touchstart", closeListWhenClickedOutside);
    document.addEventListener("keydown", closeListOnEscape);
    return () => {
      document.removeEventListener("mousedown", closeListWhenClickedOutside);
      document.removeEventListener("touchstart", closeListWhenClickedOutside);
      document.removeEventListener("keydown", closeListOnEscape);
    };
  }, [isListOpen]);

  function chooseOption(newValue: string) {
    onChange(newValue);
    setIsListOpen(false);
  }

  // Arrow keys open the list, like a normal select.
  function openListOnArrowKey(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    setIsListOpen(true);
  }

  return (
    <div ref={fieldRef} className="relative">
      {/* Invisible box that carries the value into the form and makes "required" work. */}
      <input
        type="text"
        name={name}
        value={value}
        required={isRequired}
        onChange={() => {}}
        tabIndex={-1}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px w-full opacity-0"
      />

      <button
        id={id}
        type="button"
        onClick={() => setIsListOpen((wasOpen) => !wasOpen)}
        onKeyDown={openListOnArrowKey}
        aria-haspopup="listbox"
        aria-expanded={isListOpen}
        className={`${formInputClassName} flex items-center justify-between gap-3 text-left ${
          isListOpen ? "border-brand-600 ring-4 ring-brand-100" : ""
        }`}
      >
        <span className={`flex min-w-0 items-center gap-3 ${chosenOption ? "text-zinc-900" : "text-zinc-400"}`}>
          {chosenOption && <OptionPicture option={chosenOption} sizeInPixels={28} />}
          <span className="truncate">{chosenOption ? chosenOption.label : placeholder}</span>
        </span>
        <ChevronDownIcon
          width={18}
          height={18}
          className={`shrink-0 text-brand-600 transition duration-300 ease-smooth ${isListOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isListOpen && (
        <ul
          role="listbox"
          className="animate-pop absolute inset-x-0 top-full z-30 mt-1.5 max-h-80 origin-top overflow-y-auto rounded-2xl border border-brand-100 bg-white p-1 shadow-lift"
        >
          {options.map((option) => {
            const isChosen = option.value === value;

            return (
              <li key={option.value} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={isChosen}
                  onClick={() => chooseOption(option.value)}
                  className={`flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left text-base font-medium transition duration-200 ease-smooth ${
                    isChosen
                      ? "bg-linear-to-r from-brand-600 to-brand-700 text-white"
                      : "text-zinc-800 hover:bg-brand-50 hover:text-brand-700"
                  }`}
                >
                  <OptionPicture option={option} sizeInPixels={40} />
                  <span className="min-w-0 flex-1">{option.label}</span>
                  {isChosen && <CheckIcon width={18} height={18} className="shrink-0 text-accent-300" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

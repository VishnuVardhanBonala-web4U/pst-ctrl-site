import type { ReactNode } from "react";

type FormFieldProps = {
  label: string;
  /** Must match the `id` of the input inside, so clicking the label selects the input. */
  inputId: string;
  children: ReactNode;
};

/** Same look for every text box, drop-down and message box in our forms. */
export const formInputClassName =
  "w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 shadow-sm transition duration-200 placeholder:text-zinc-400 focus:border-brand-600 focus:outline-none focus:ring-4 focus:ring-brand-100";

/** A label with the input (children) under it. */
export default function FormField({ label, inputId, children }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={inputId} className="mb-1 block text-sm font-medium text-zinc-700">
        {label}
      </label>
      {children}
    </div>
  );
}

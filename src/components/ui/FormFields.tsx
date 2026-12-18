import type {
  InputHTMLAttributes,
  ReactNode,
  TextareaHTMLAttributes,
} from "react";
import { forwardRef } from "react";

type FieldProps = {
  id: string;
  label: string;
  children: ReactNode;
};

const controlStyles =
  "mt-2 min-w-0 w-full rounded-xl border border-brand/20 bg-white px-4 py-3 text-foreground outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15";

export function Field({ id, label, children }: FieldProps) {
  return (
    <div className="min-w-0">
      <label className="block text-sm font-medium text-foreground" htmlFor={id}>
        {label}
      </label>
      {children}
    </div>
  );
}

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input(props, ref) {
    return <input className={controlStyles} ref={ref} {...props} />;
  },
);

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={controlStyles} {...props} />;
}

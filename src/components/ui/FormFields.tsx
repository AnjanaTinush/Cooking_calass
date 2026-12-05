import type {
  InputHTMLAttributes,
  ReactNode,
  TextareaHTMLAttributes,
} from "react";

type FieldProps = {
  id: string;
  label: string;
  children: ReactNode;
};

const controlStyles =
  "mt-2 w-full rounded-xl border border-brand/20 bg-white px-4 py-3 text-foreground outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15";

export function Field({ id, label, children }: FieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground" htmlFor={id}>
        {label}
      </label>
      {children}
    </div>
  );
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={controlStyles} {...props} />;
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={controlStyles} {...props} />;
}

import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

const buttonStyles =
  "motion-press inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60";

export function Button({
  className = "",
  variant = "primary",
  ...props
}: ButtonProps) {
  const variantStyles =
    variant === "primary"
      ? "bg-brand text-white hover:bg-[#294231]"
      : "border border-brand/25 bg-white text-brand hover:bg-brand/5";

  return (
    <button
      className={`${buttonStyles} ${variantStyles} ${className}`.trim()}
      {...props}
    />
  );
}

export { buttonStyles };

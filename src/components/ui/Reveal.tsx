import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  direction?: "up" | "left" | "right" | "scale";
};

export function Reveal({ children, className = "", direction = "up" }: RevealProps) {
  return (
    <div className={`reveal-on-scroll ${className}`.trim()} data-reveal-direction={direction}>
      {children}
    </div>
  );
}

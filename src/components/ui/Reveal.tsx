import type { CSSProperties, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  direction?: "up" | "left" | "right" | "scale";
};

export function Reveal({ children, className = "", direction = "up", delayMs = 0 }: RevealProps) {
  return (
    <div
      className={`reveal-on-scroll ${className}`.trim()}
      data-reveal-direction={direction}
      style={{ "--reveal-delay": `${Math.min(delayMs * 1.1, 300)}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

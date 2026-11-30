import "server-only";
import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-lexend text-[10px] font-bold tracking-[0.22em] text-primary-accent">
      {children}
    </p>
  );
}

type Props = {
  eyebrow: string;
  title: string;
  description?: ReactNode;
};

export function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-2 text-2xl font-bold text-mirai-text">{title}</h2>
      {description && (
        <p className="mt-2 text-sm leading-[1.9] text-mirai-text-subtle">
          {description}
        </p>
      )}
    </div>
  );
}

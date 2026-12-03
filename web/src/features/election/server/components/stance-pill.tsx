import "server-only";
import { cn } from "@/lib/utils";
import type { Stance } from "../../shared/types";
import { getStanceClass } from "../../shared/utils/issue";

export function StancePill({ stance }: { stance: Stance }) {
  return (
    <span
      className={cn(
        "shrink-0 rounded-full border bg-card px-2.5 py-0.5 text-[11px] font-bold",
        getStanceClass(stance)
      )}
    >
      {stance}
    </span>
  );
}

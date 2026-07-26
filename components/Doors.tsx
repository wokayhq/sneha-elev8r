import { cn } from "@/lib/utils";

/** The two brushed-steel lift doors that slide apart on arrival. */
export default function Doors({ phase }: { phase: string }) {
  const open = phase === "open";
  const panel =
    "relative h-full flex-1 bg-door-panel transition-transform [transition-duration:1250ms] ease-door";

  return (
    <div className="fixed inset-0 z-[90] flex pointer-events-none" aria-hidden="true">
      <div className={cn(panel, "border-r border-[rgba(92,82,68,0.3)] shadow-door-left", open && "-translate-x-[101%]")} />
      <div
        className={cn(
          "absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-[#e5443a] shadow-seam transition-opacity duration-300",
          phase === "arming" ? "opacity-100" : "opacity-0"
        )}
      />
      <div className={cn(panel, "border-l border-[rgba(92,82,68,0.3)] shadow-door-right", open && "translate-x-[101%]")} />
    </div>
  );
}

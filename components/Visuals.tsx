import { Building2 } from "lucide-react"
import type { Hostel } from "@/data"
import { cn } from "@/lib/utils"

/* Drawn stand-ins for photos. The demo ships no faces and no stock pictures. */

export function InitialsAvatar({ name, label, className }: { name: string; label?: string; className?: string }) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("")
  return (
    <span
      role="img"
      aria-label={label ?? name}
      className={cn(
        "rounded-full shrink-0 grid place-items-center font-semibold leading-none text-white bg-gradient-to-br from-[#0071e3] to-[#5856d6] border border-black/[0.06] select-none",
        className,
      )}
    >
      {initials}
    </span>
  )
}

export function HostelCover({ hostel, large, className }: { hostel: Pick<Hostel, "name" | "cover" | "type">; large?: boolean; className?: string }) {
  const [from, to] = hostel.cover
  return (
    <div
      role="img"
      aria-label={`${hostel.name} cover illustration`}
      className={cn("relative overflow-hidden", className)}
      style={{ backgroundImage: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      {/* window grid, drawn in CSS so the page needs no image files */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.9) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.9) 2px, transparent 2px)",
          backgroundSize: large ? "36px 28px" : "18px 14px",
        }}
      />
      <div className="absolute inset-0 grid place-items-center">
        <span className={cn("rounded-2xl bg-white/90 grid place-items-center shadow-sm", large ? "w-16 h-16" : "w-9 h-9 rounded-xl")}>
          <Building2 className={cn("text-[#1d1d1f]", large ? "w-8 h-8" : "w-4.5 h-4.5")} />
        </span>
      </div>
    </div>
  )
}

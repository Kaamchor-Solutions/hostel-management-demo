"use client"
import Link from "next/link"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/* Shared pitch-grade primitives — enforces one header height, one padding, one radius */

export function PageHeader({
  title,
  subtitle,
  icon,
  actions,
}: {
  title: string
  subtitle: string
  icon?: ReactNode
  actions?: ReactNode
}) {
  return (
    <div className="card overflow-hidden">
      <div className="px-4 sm:px-6 min-h-[68px] py-3.5 flex items-center justify-between gap-3">
        <div className="min-w-0 flex items-center gap-3">
          {icon && (
            <span className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl bg-[#f5f5f7] border border-black/[0.06] grid place-items-center shrink-0">
              {icon}
            </span>
          )}
          <div className="min-w-0 flex flex-col justify-center">
            <h1 className="text-[16px] sm:text-[18px] font-semibold tracking-tight leading-snug">
              {title}
            </h1>
            <p className="text-[12px] sm:text-[12.5px] text-[#6e6e73] leading-snug mt-1 line-clamp-2">
              {subtitle}
            </p>
          </div>
        </div>
        {actions && <div className="hidden sm:flex items-center gap-2 shrink-0">{actions}</div>}
      </div>
      {actions && (
        <div className="sm:hidden px-4 pb-4 grid gap-2 [&_button]:w-full [&_button]:min-h-[42px] [&_a]:w-full [&_a]:min-h-[42px] [&_a]:text-center">{actions}</div>
      )}
    </div>
  )
}

export function Card({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={cn("card", className)}>{children}</div>
}

export function CardHeader({
  title,
  subtitle,
  right,
}: {
  title: ReactNode
  subtitle?: string
  right?: ReactNode
}) {
  return (
    <div className="min-h-[60px] px-5 py-3 flex items-center justify-between gap-4 border-b border-black/[0.06]">
      <div className="min-w-0">
        <h3 className="text-[14px] font-semibold tracking-tight leading-tight flex items-center gap-2">
          {title}
        </h3>
        {subtitle && (
          <p className="text-[12px] text-[#6e6e73] leading-snug mt-1 truncate">{subtitle}</p>
        )}
      </div>
      {right && <div className="flex items-center gap-2 shrink-0">{right}</div>}
    </div>
  )
}

export function Pill({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "green" | "amber" | "red" | "blue" }) {
  const tones: Record<string, string> = {
    neutral: "bg-[#f5f5f7] text-[#424245] border-black/[0.06]",
    green: "bg-green-50 text-green-700 border-green-200",
    amber: "bg-amber-50 text-amber-700 border-amber-200",
    red: "bg-red-50 text-red-600 border-red-200",
    blue: "bg-[#0071e3]/10 text-[#0071e3] border-[#0071e3]/20",
  }
  return (
    <span className={cn("h-6 inline-flex items-center px-2.5 rounded-full border text-[11px] font-semibold leading-none whitespace-nowrap", tones[tone])}>
      {children}
    </span>
  )
}

export function PrimaryButton({
  children,
  href,
  onClick,
  className,
}: {
  children: ReactNode
  href?: string
  onClick?: () => void
  className?: string
}) {
  const cls = cn(
    "btn-press h-10 sm:h-8 inline-flex items-center justify-center gap-2 px-5 sm:px-4 rounded-full bg-[#1d1d1f] text-white text-[13px] sm:text-[12.5px] font-semibold leading-none hover:bg-black whitespace-nowrap",
    className
  )
  if (href) return <Link href={href} className={cls}>{children}</Link>
  return <button onClick={onClick} className={cls}>{children}</button>
}

export function GhostButton({
  children,
  href,
  onClick,
}: {
  children: ReactNode
  href?: string
  onClick?: () => void
}) {
  const cls =
    "btn-press h-10 sm:h-8 inline-flex items-center justify-center gap-2 px-5 sm:px-4 rounded-full bg-white border border-black/10 text-[13px] sm:text-[12.5px] font-medium leading-none hover:bg-[#f5f5f7] whitespace-nowrap"
  if (href) return <Link href={href} className={cls}>{children}</Link>
  return <button onClick={onClick} className={cls}>{children}</button>
}

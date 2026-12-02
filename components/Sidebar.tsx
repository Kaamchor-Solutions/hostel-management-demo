"use client"
import Link from "next/link"
import type { ComponentType } from "react"
import { usePathname } from "next/navigation"
import { LayoutDashboard, QrCode, UtensilsCrossed, MessageSquareWarning, Wallet, Star, GraduationCap, Building2 } from "lucide-react"
import { useRole, Role } from "./RoleContext"

const ALL: Role[] = ["College Admin", "Warden", "PG Owner", "Student"]

const mainNav: { href: string; label: string; icon: ComponentType<{ className?: string; strokeWidth?: number }>; match: (p: string) => boolean; showFor: Role[] }[] = [
  { href: "/", label: "Home", icon: LayoutDashboard, match: (p: string) => p === "/", showFor: ALL },
  { href: "/attendance", label: "Attendance", icon: QrCode, match: (p: string) => p.startsWith("/attendance"), showFor: ["College Admin", "Warden", "PG Owner"] },
  { href: "/mess", label: "Food", icon: UtensilsCrossed, match: (p: string) => p.startsWith("/mess"), showFor: ALL },
  { href: "/grievances", label: "Complaints", icon: MessageSquareWarning, match: (p: string) => p.startsWith("/grievances"), showFor: ALL },
  { href: "/revenue", label: "Fees", icon: Wallet, match: (p: string) => p.startsWith("/revenue"), showFor: ["College Admin", "Warden", "PG Owner"] },
]

const secondaryNav: { href: string; label: string; icon: ComponentType<{ className?: string; strokeWidth?: number }>; match: (p: string) => boolean; showFor: Role[] }[] = [
  { href: "/hostels/uptown-pg-sector-9", label: "Hostel Reviews", icon: Star, match: (p: string) => p.startsWith("/hostels"), showFor: ALL },
  { href: "/student", label: "Student View", icon: GraduationCap, match: (p: string) => p.startsWith("/student"), showFor: ["College Admin", "Student"] },
]

function NavItem({ href, label, icon: Icon, active }: { href: string; label: string; icon: ComponentType<{ className?: string; strokeWidth?: number }>; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`btn-press flex items-center gap-3 px-3 h-10 rounded-xl text-[13px] font-medium leading-none transition-colors whitespace-nowrap ${
        active
          ? "bg-[#1d1d1f] text-white shadow-sm"
          : "text-[#6e6e73] hover:bg-white hover:text-[#1d1d1f] border border-transparent hover:border-black/[0.06]"
      }`}
    >
      <Icon className="w-[18px] h-[18px] shrink-0" /> {label}
    </Link>
  )
}

export function Sidebar(){
  const path = usePathname()
  const { role } = useRole()
  const main = mainNav.filter((i) => i.showFor.includes(role))
  const secondary = secondaryNav.filter((i) => i.showFor.includes(role))
  return (
    <aside className="hidden md:flex w-[224px] shrink-0 flex-col gap-5 pt-5 sticky top-[84px] self-start max-h-[calc(100vh-100px)] overflow-auto">
      <nav aria-label="Primary" className="space-y-1">
        <div className="px-3 pb-2 text-[10.5px] font-semibold tracking-widest uppercase text-[#6e6e73]">Manage</div>
        {main.map(item=>(
          <NavItem key={item.href} href={item.href} label={item.label} icon={item.icon} active={item.match(path)} />
        ))}
      </nav>
      <nav aria-label="Secondary" className="space-y-1">
        <div className="px-3 pb-2 text-[10.5px] font-semibold tracking-widest uppercase text-[#6e6e73]">Reviews & App</div>
        {secondary.map(item=>(
          <NavItem key={item.href} href={item.href} label={item.label} icon={item.icon} active={item.match(path)} />
        ))}
      </nav>
      <div className="mt-auto space-y-3 pb-1">
        <div className="rounded-2xl bg-white border border-black/[0.06] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div className="text-[10.5px] font-semibold tracking-widest text-[#6e6e73] uppercase leading-none">College Software</div>
          <div className="text-[13px] font-semibold mt-2 leading-none">Connected</div>
          <div className="text-[12px] text-[#6e6e73] leading-snug mt-1.5">Updates by itself • 2 min ago</div>
          <div className="mt-3 h-7 inline-flex items-center gap-2 px-2.5 rounded-full bg-green-50 border border-green-200 text-[11px] font-semibold text-green-700 leading-none">
            <span className="w-2 h-2 rounded-full bg-green-500"/> Working
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 h-8 text-[12px] text-[#6e6e73] leading-none">
          <Building2 className="w-4 h-4 shrink-0"/> <span className="leading-none">4 Hostels • 180 Students</span>
        </div>
      </div>
    </aside>
  )
}

export function MobileNav(){
  const path = usePathname()
  const { role } = useRole()
  const allItems: { href: string; label: string; icon: ComponentType<{ className?: string; strokeWidth?: number }>; match: (p: string) => boolean; showFor: Role[] }[] = [
    { href: "/", label: "Home", icon: LayoutDashboard, match: (p: string) => p === "/", showFor: ALL },
    { href: "/attendance", label: "QR", icon: QrCode, match: (p: string) => p.startsWith("/attendance"), showFor: ["College Admin", "Warden", "PG Owner"] },
    { href: "/mess", label: "Mess", icon: UtensilsCrossed, match: (p: string) => p.startsWith("/mess"), showFor: ALL },
    { href: "/grievances", label: "Tickets", icon: MessageSquareWarning, match: (p: string) => p.startsWith("/grievances"), showFor: ALL },
    { href: "/revenue", label: "Revenue", icon: Wallet, match: (p: string) => p.startsWith("/revenue"), showFor: ["College Admin", "Warden", "PG Owner"] },
    { href: "/hostels/uptown-pg-sector-9", label: "Reviews", icon: Star, match: (p: string) => p.startsWith("/hostels"), showFor: ALL },
    { href: "/student", label: "Student", icon: GraduationCap, match: (p: string) => p.startsWith("/student"), showFor: ["College Admin", "Student"] },
  ]
  const items = allItems.filter((i) => i.showFor.includes(role))
  return (
    <nav aria-label="Mobile" className="md:hidden fixed bottom-0 inset-x-0 z-40 glass border-t border-black/[0.06]">
      <div className="flex overflow-x-auto overscroll-x-contain h-[64px] px-2 pb-[env(safe-area-inset-bottom)] scrollbar-none" style={{ scrollbarWidth: "none" }}>
        {items.map(item => {
          const active = item.match(path)
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`btn-press flex-1 min-w-[64px] flex flex-col items-center justify-center gap-1.5 rounded-xl text-[10px] font-medium leading-none ${active ? "text-[#1d1d1f]" : "text-[#6e6e73]"}`}
            >
              <item.icon className="w-[22px] h-[22px]" strokeWidth={active ? 2.2 : 1.8} />
              {item.label}
              {active ? <span className="w-1 h-1 rounded-full bg-[#1d1d1f]" /> : <span className="w-1 h-1" />}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

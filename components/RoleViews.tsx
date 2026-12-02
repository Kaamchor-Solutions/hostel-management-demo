"use client"
import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  QrCode, ScanLine, CheckCircle2, UtensilsCrossed, AlertCircle,
  Star, Wallet, Building2, ArrowUpRight, ChevronRight, CalendarClock, Clock3,
} from "lucide-react"
import { attendanceToday, messMenu, grievances, classTimetable, hostelTimings } from "@/data"
import { HostelCover } from "@/components/Visuals"
import { useClientValue } from "@/lib/client-value"
import {
  ownerHostels, ownerAttendance, ownerPayments, ownerGrievances,
  myProfile, myAttendance, myPayment,
} from "@/lib/roles"
import { QrPattern } from "./QrPattern"

/* ---------------- shared bits ---------------- */

function useToast() {
  const [msg, setMsg] = useState<string | null>(null)
  const t = useRef<ReturnType<typeof setTimeout> | null>(null)
  useEffect(() => () => { if (t.current) clearTimeout(t.current) }, [])
  const show = (m: string) => {
    setMsg(m)
    if (t.current) clearTimeout(t.current)
    t.current = setTimeout(() => setMsg(null), 2400)
  }
  const el = msg ? (
    <div role="status" className="fixed top-[96px] left-1/2 -translate-x-1/2 glass rounded-full px-5 h-9 inline-flex items-center gap-2 text-[13px] font-medium shadow-xl border border-black/[0.06] z-[60] max-w-[90vw]">
      <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" /><span className="truncate">{msg}</span>
    </div>
  ) : null
  return { show, el }
}

function Hero({ eyebrow, title, sub, right }: { eyebrow: string; title: string; sub: string; right?: React.ReactNode }) {
  return (
    <motion.section initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl bg-[#1d1d1f] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
      <div className="min-w-0">
        <div className="text-[10.5px] font-semibold tracking-[0.12em] text-white/60 uppercase leading-none">{eyebrow}</div>
        <h1 className="text-[20px] sm:text-[22px] font-semibold tracking-tight leading-tight mt-2">{title}</h1>
        <p className="text-[12.5px] sm:text-[13px] text-white/70 leading-relaxed mt-2 max-w-[720px]">{sub}</p>
      </div>
      {right && <div className="flex items-center gap-2 shrink-0">{right}</div>}
    </motion.section>
  )
}

/* ---------------- WARDEN ---------------- */

export function WardenView() {
  const { show, el } = useToast()
  const [list, setList] = useState(attendanceToday)
  const [tickets, setTickets] = useState(grievances)
  const [scanning, setScanning] = useState(false)
  const present = list.filter((a) => a.status === "Present").length
  const late = list.filter((a) => a.status === "Late").length
  const open = tickets.filter((g) => g.status !== "Resolved").length

  const scan = () => {
    if (scanning) return
    const target = list.find((a) => a.status === "Absent") || list.find((a) => a.status !== "Present")
    if (!target) { setList(attendanceToday); show("Demo reset"); return }
    setScanning(true)
    setTimeout(() => {
      setList((prev) => prev.map((p) => p.studentId === target.studentId ? { ...p, status: "Present" as const, time: "now" } : p))
      setScanning(false)
      show(`✓ ${target.name} is Present — college can see`)
    }, 900)
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      {el}
      <Hero
        eyebrow="You are seeing: Warden view"
        title="Today's checks"
        sub="Who is in, what needs fixing, and how much food to make. Fees and marketing are hidden here on purpose."
        right={<span className="inline-flex h-8 items-center px-3 rounded-full bg-white/10 border border-white/10 text-[11px] font-medium whitespace-nowrap">All hostels</span>}
      />

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" aria-label="Today">
        {[
          { k: "Present", v: String(present), sub: "out of 180", icon: CheckCircle2 },
          { k: "Late", v: String(late), sub: "need a check", icon: ScanLine },
          { k: "Complaints open", v: String(open), sub: "with reply time", icon: AlertCircle },
          { k: "Eating tonight", v: "172", sub: "tell the kitchen", icon: UtensilsCrossed },
        ].map((c, i) => (
          <motion.div key={c.k} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="card p-4">
            <div className="w-8 h-8 rounded-full bg-[#1d1d1f] text-white grid place-items-center"><c.icon className="w-4 h-4" /></div>
            <div className="text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[#6e6e73] mt-3 leading-none">{c.k}</div>
            <div className="text-[22px] font-semibold tabular-nums leading-none mt-2">{c.v}</div>
            <div className="text-[12px] text-[#6e6e73] mt-1.5 leading-none">{c.sub}</div>
          </motion.div>
        ))}
      </section>

      <div className="grid lg:grid-cols-2 gap-3 sm:gap-4 items-start">
        <section className="card overflow-hidden" aria-label="Attendance check">
          <div className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/[0.06]">
            <div><h2 className="text-[14px] font-semibold">Who is in today</h2><p className="text-[12px] text-[#6e6e73] mt-1">Scan at the gate, college sees it too.</p></div>
            <button onClick={scan} disabled={scanning} className="btn-press h-10 sm:h-8 inline-flex items-center justify-center gap-2 bg-[#1d1d1f] text-white px-4 rounded-full text-[13px] sm:text-[12.5px] font-semibold whitespace-nowrap disabled:opacity-60"><ScanLine className="w-4 h-4" />{scanning ? "Scanning…" : "Try a Scan"}</button>
          </div>
          <div className="divide-y divide-black/[0.04]">
            {list.map((a) => (
              <div key={a.studentId} className="min-h-[48px] py-2 px-4 flex items-center gap-3">
                <div className="flex-1 min-w-0"><div className="text-[13px] font-medium truncate">{a.name}</div><div className="text-[11px] text-[#6e6e73] truncate">{a.hostel} • {a.time}</div></div>
                <span className={`h-6 inline-flex items-center px-2.5 rounded-full text-[11px] font-semibold border whitespace-nowrap ${a.status === "Present" ? "bg-green-50 text-green-700 border-green-200" : a.status === "Late" ? "bg-amber-50 text-amber-700 border-amber-200" : a.status === "Absent" ? "bg-red-50 text-red-600 border-red-200" : "bg-zinc-50 text-zinc-600 border-zinc-200"}`}>{a.status}</span>
              </div>
            ))}
          </div>
          <Link href="/attendance" className="m-4 btn-press h-10 sm:h-8 inline-flex items-center justify-center rounded-full bg-[#f5f5f7] border border-black/[0.06] text-[13px] sm:text-[12.5px] font-medium">Open full attendance <ChevronRight className="w-4 h-4" /></Link>
        </section>

        <section className="card p-5" aria-label="Complaints to fix">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[14px] font-semibold">Complaints to fix</h2>
            <span className="h-6 inline-flex items-center px-2.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-semibold tabular-nums">{open} open</span>
          </div>
          <div className="mt-4 space-y-2.5">
            {tickets.slice(0, 4).map((g) => (
              <div key={g.id} className="rounded-xl border border-black/[0.06] p-3">
                <div className="flex items-center gap-2 text-[11px]"><span className="font-mono bg-[#f5f5f7] px-2 py-0.5 rounded-md">{g.id}</span><span className="px-2 py-0.5 rounded-full border">{g.category}</span><span className="ml-auto text-[#6e6e73]">{g.sla}</span></div>
                <div className="text-[13px] font-medium mt-2">{g.title}</div>
                <div className="text-[11px] text-[#6e6e73] mt-1">{g.student} • {g.hostel}</div>
                <div className="mt-2 flex items-center gap-2">
                  <span className={`h-6 inline-flex items-center px-2 rounded-full text-[11px] font-semibold border ${g.status === "Resolved" ? "bg-green-50 text-green-700 border-green-200" : "bg-amber-50 text-amber-700 border-amber-200"}`}>{g.status}</span>
                  {g.status !== "Resolved" && <button onClick={() => { setTickets((p) => p.map((x) => x.id === g.id ? { ...x, status: "Resolved" as const, sla: "Done just now" } : x)); show("Marked done") }} className="btn-press ml-auto h-7 px-3 rounded-full bg-[#0071e3]/10 text-[#0071e3] text-[12px] font-semibold">Done →</button>}
                </div>
              </div>
            ))}
          </div>
          <Link href="/grievances" className="btn-press mt-4 w-full h-10 sm:h-8 inline-flex items-center justify-center rounded-full bg-[#f5f5f7] border border-black/[0.06] text-[13px] sm:text-[12.5px] font-medium text-[#0071e3]">See all complaints</Link>
        </section>
      </div>

      <section className="card p-5" aria-label="Food today">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[14px] font-semibold flex items-center gap-2"><UtensilsCrossed className="w-4 h-4" /> Food today</h2>
          <span className="h-6 inline-flex items-center px-2.5 rounded-full bg-[#f5f5f7] border border-black/[0.04] text-[11px] font-medium tabular-nums">172 eating tonight</span>
        </div>
        <div className="mt-3 text-[13px]">Dinner: Dal Makhani + Rice • 4.3★</div>
        <p className="text-[12px] text-[#6e6e73] mt-1">Count goes to the kitchen at 6 PM. Counting cuts waste by 18%.</p>
        <Link href="/mess" className="btn-press mt-4 h-10 sm:h-8 inline-flex items-center justify-center px-5 rounded-full bg-[#1d1d1f] text-white text-[13px] sm:text-[12.5px] font-semibold">Open weekly menu</Link>
      </section>
    </div>
  )
}

/* ---------------- PG OWNER ---------------- */

export function PgOwnerView() {
  const { show, el } = useToast()
  const [tickets, setTickets] = useState(ownerGrievances)
  const totalCap = ownerHostels.reduce((s, h) => s + h.capacity, 0)
  const totalOcc = ownerHostels.reduce((s, h) => s + h.occupancy, 0)
  const occPct = Math.round((totalOcc / totalCap) * 100)
  const empty = totalCap - totalOcc
  const dueCount = ownerPayments.filter((p) => p.status === "Overdue" || !p.reconciled).length

  return (
    <div className="space-y-4 sm:space-y-5">
      {el}
      <Hero
        eyebrow="You are seeing: PG Owner view"
        title="Your PGs"
        sub="Only your buildings are shown here. The college sees attendance by itself — that trust brings you new students."
        right={<span className="inline-flex h-8 items-center px-3 rounded-full bg-white/10 border border-white/10 text-[11px] font-medium whitespace-nowrap">2 PGs • Sector 9 + Lakeview Road</span>}
      />

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4" aria-label="My PGs">
        {[
          { k: "Beds filled", v: `${occPct}%`, sub: `${totalOcc} of ${totalCap}`, icon: Building2 },
          { k: "Empty beds", v: String(empty), sub: "reviews fill these", icon: Star },
          { k: "Rating", v: "4.0★", sub: "142 reviews", icon: Star },
          { k: "To check", v: String(dueCount), sub: "fees need a look", icon: Wallet },
        ].map((c, i) => (
          <motion.div key={c.k} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="card p-4">
            <div className="w-8 h-8 rounded-full bg-[#1d1d1f] text-white grid place-items-center"><c.icon className="w-4 h-4" /></div>
            <div className="text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[#6e6e73] mt-3 leading-none">{c.k}</div>
            <div className="text-[22px] font-semibold tabular-nums leading-none mt-2">{c.v}</div>
            <div className="text-[12px] text-[#6e6e73] mt-1.5 leading-none">{c.sub}</div>
          </motion.div>
        ))}
      </section>

      <div className="grid lg:grid-cols-2 gap-3 sm:gap-4 items-start">
        <section className="card p-5" aria-label="My buildings">
          <h2 className="text-[14px] font-semibold">My buildings</h2>
          <div className="mt-4 space-y-3">
            {ownerHostels.map((h) => {
              const pct = Math.round((h.occupancy / h.capacity) * 100)
              return (
                <div key={h.id} className="rounded-xl border border-black/[0.06] overflow-hidden">
                  <HostelCover hostel={h} className="h-28 w-full" />
                  <div className="p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-[13px] font-semibold truncate">{h.name}</div>
                      <div className="text-[12px] tabular-nums text-[#6e6e73] whitespace-nowrap">★ {h.rating} • {h.reviewCount}</div>
                    </div>
                    <div className="mt-2 h-2 rounded-full bg-[#f5f5f7] overflow-hidden"><div className={`h-full rounded-full ${pct < 65 ? "bg-red-500" : pct < 85 ? "bg-amber-500" : "bg-[#1d1d1f]"}`} style={{ width: `${pct}%` }} /></div>
                    <div className="mt-1.5 flex items-center justify-between text-[11px]"><span className="text-[#6e6e73] tabular-nums">{h.occupancy}/{h.capacity} beds • {pct}%</span><Link href={`/hostels/${h.slug}`} className="font-semibold text-[#0071e3] inline-flex items-center gap-0.5">See review page <ArrowUpRight className="w-3.5 h-3.5" /></Link></div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <div className="space-y-3 sm:space-y-4">
          <section className="card p-5" aria-label="New students">
            <h2 className="text-[14px] font-semibold">New students from reviews</h2>
            <p className="text-[12px] text-[#6e6e73] mt-1">Last 30 days, Sector 9 page.</p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center tabular-nums">
              <div className="rounded-xl bg-[#f5f5f7] p-3"><div className="text-[18px] font-semibold">1,240</div><div className="text-[11px] text-[#6e6e73] mt-1">Views</div></div>
              <div className="rounded-xl bg-[#f5f5f7] p-3"><div className="text-[18px] font-semibold">24</div><div className="text-[11px] text-[#6e6e73] mt-1">Asked</div></div>
              <div className="rounded-xl bg-green-50 border border-green-200 p-3"><div className="text-[18px] font-semibold">8</div><div className="text-[11px] text-green-700 mt-1">Joined</div></div>
            </div>
            <button onClick={() => show("Thanks! We will call you.")} className="btn-press mt-4 w-full h-10 sm:h-9 inline-flex items-center justify-center rounded-full bg-[#0071e3] text-white text-[13px] font-semibold">Get more students</button>
          </section>

          <section className="card p-5" aria-label="Fix list">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-semibold">Things to fix</h2>
              <span className="h-6 px-2.5 inline-flex items-center rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-semibold tabular-nums">{tickets.filter((t) => t.status !== "Resolved").length} open</span>
            </div>
            <div className="mt-3 space-y-2">
              {tickets.length === 0 && <p className="text-[12.5px] text-[#6e6e73]">All fixed. Nice.</p>}
              {tickets.map((g) => (
                <div key={g.id} className="rounded-xl border border-black/[0.06] p-3">
                  <div className="text-[13px] font-medium">{g.title}</div>
                  <div className="text-[11px] text-[#6e6e73] mt-1">{g.student} • {g.sla}</div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className={`h-6 px-2 inline-flex items-center rounded-full text-[11px] font-semibold border ${g.status === "Resolved" ? "bg-green-50 text-green-700 border-green-200" : "bg-amber-50 text-amber-700 border-amber-200"}`}>{g.status}</span>
                    {g.status !== "Resolved" && <button onClick={() => { setTickets((p) => p.map((x) => x.id === g.id ? { ...x, status: "Resolved" as const, sla: "Done just now" } : x)); show("Marked done") }} className="btn-press ml-auto h-7 px-3 rounded-full bg-[#0071e3]/10 text-[#0071e3] text-[12px] font-semibold">Done →</button>}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="card overflow-hidden" aria-label="My fees">
            <div className="px-4 h-10 flex items-center justify-between bg-[#f5f5f7] border-b border-black/[0.04]">
              <span className="text-[10.5px] tracking-[0.08em] uppercase font-semibold text-[#6e6e73]">My fees • yearly</span>
              <span className="h-6 px-2.5 inline-flex items-center rounded-full bg-green-50 text-green-700 border border-green-200 text-[11px] font-semibold">92% matched</span>
            </div>
            <div className="divide-y divide-black/[0.04]">
              {ownerPayments.map((p) => (
                <div key={p.student} className="px-4 py-3 flex items-center gap-3">
                  <div className="flex-1 min-w-0"><div className="text-[13px] font-medium truncate">{p.student}</div><div className="text-[11px] text-[#6e6e73] truncate">₹{p.yearly.toLocaleString("en-IN")} • {p.mode}</div></div>
                  <span className={`h-6 px-2.5 inline-flex items-center rounded-full text-[11px] font-semibold border whitespace-nowrap ${p.status === "Paid" ? "bg-green-50 text-green-700 border-green-200" : p.status === "Overdue" ? "bg-red-50 text-red-600 border-red-200" : "bg-white border-black/[0.06]"}`}>{p.status}</span>
                </div>
              ))}
            </div>
            <Link href="/revenue" className="m-4 btn-press h-10 sm:h-8 flex items-center justify-center rounded-full bg-[#f5f5f7] border border-black/[0.06] text-[13px] sm:text-[12.5px] font-medium">Open full fees <ChevronRight className="w-4 h-4" /></Link>
          </section>
        </div>
      </div>

      <section className="card p-5" aria-label="Today at my PGs">
        <h2 className="text-[14px] font-semibold">Today at my PGs</h2>
        <div className="mt-3 space-y-2">
          {ownerAttendance.map((a) => (
            <div key={a.studentId} className="min-h-[44px] flex items-center gap-3 rounded-xl bg-[#fbfbfd] border border-black/[0.04] px-3 py-2">
              <div className="flex-1 min-w-0"><div className="text-[13px] font-medium truncate">{a.name}</div><div className="text-[11px] text-[#6e6e73]">{a.hostel} • {a.time}</div></div>
              <span className={`h-6 px-2.5 inline-flex items-center rounded-full text-[11px] font-semibold border ${a.status === "Present" ? "bg-green-50 text-green-700 border-green-200" : "bg-amber-50 text-amber-700 border-amber-200"}`}>{a.status}</span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-[#6e6e73]">The college sees this by itself — you don&apos;t need to send anything.</p>
      </section>
    </div>
  )
}

/* ---------------- STUDENT ---------------- */

export function StudentView() {
  const [rating, setRating] = useState(0)
  const todayIdx = useClientValue(() => (new Date().getDay() + 6) % 7, 0)
  const todayTT = classTimetable[todayIdx]
  const pct = myPayment.yearly ? Math.round((myPayment.paid / myPayment.yearly) * 100) : 50

  return (
    <div className="space-y-4 sm:space-y-5">
      <Hero
        eyebrow="You are seeing: Student view"
        title={`Hi ${myProfile.name.split(" ")[0]} 👋`}
        sub={`${myProfile.course} • Room ${myProfile.room} • ${myProfile.hostelId === "h1" ? "Aryabhatta Bhawan" : "Your hostel"}. Show your QR at the gate.`}
        right={<Link href="/student" className="btn-press h-8 inline-flex items-center px-4 rounded-full bg-white text-black text-[12px] font-semibold whitespace-nowrap">Open my app <ArrowUpRight className="w-3.5 h-3.5" /></Link>}
      />

      <div className="grid md:grid-cols-[300px_1fr] gap-4 items-start">
        <section className="mx-auto w-full max-w-[300px] rounded-[32px] border-[7px] border-black bg-black overflow-hidden shadow-lg" aria-label="My QR">
          <div className="bg-white p-4">
            <div className="mx-auto w-20 h-1.5 rounded-full bg-black/10 mb-3" aria-hidden="true" />
            <div className="text-center">
              <div className="text-[13px] font-semibold">{myProfile.name}</div>
              <div className="text-[11px] text-[#6e6e73] mt-0.5">{myAttendance.status} today • {myAttendance.time}</div>
            </div>
            <div className="mt-3 rounded-2xl bg-[#f5f5f7] border border-black/[0.05] p-3">
              <div className="aspect-square rounded-xl bg-white relative overflow-hidden border border-black/[0.05]">
                <QrPattern seed={21} />
                <div className="absolute inset-0 grid place-items-center"><div className="w-10 h-10 rounded-xl bg-white border shadow grid place-items-center"><QrCode className="w-5 h-5" /></div></div>
              </div>
              <div className="text-[10.5px] tracking-[0.1em] uppercase font-bold mt-2 text-center">My QR • show at gate</div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center tabular-nums">
              <div className="rounded-xl bg-green-50 border border-green-200 py-2"><div className="font-bold text-[13px]">24</div><div className="text-green-700 text-[10.5px] font-semibold">Present</div></div>
              <div className="rounded-xl bg-amber-50 border border-amber-200 py-2"><div className="font-bold text-[13px]">2</div><div className="text-amber-700 text-[10.5px] font-semibold">Late</div></div>
              <div className="rounded-xl bg-red-50 border border-red-200 py-2"><div className="font-bold text-[13px]">1</div><div className="text-red-600 text-[10.5px] font-semibold">Absent</div></div>
            </div>
          </div>
        </section>

        <div className="space-y-3">
          <section className="card p-5" aria-label="Tonight food">
            <h2 className="text-[13px] font-semibold flex items-center gap-2"><UtensilsCrossed className="w-4 h-4" /> Tonight&apos;s food</h2>
            <div className="text-[13px] mt-2">Dal Makhani + Rice • 4.3★</div>
            <div className="mt-3 grid grid-cols-7 gap-1">
              {messMenu.map((m) => (
                <div key={m.day} className="rounded-lg bg-[#f5f5f7] border border-black/[0.04] py-2 text-center"><div className="text-[10px] font-bold text-[#6e6e73]">{m.day}</div><div className="text-[10.5px] font-semibold mt-0.5">{m.rating}★</div></div>
              ))}
            </div>
            <Link href="/mess" className="btn-press mt-4 h-10 sm:h-8 inline-flex items-center justify-center px-5 rounded-full bg-[#0071e3] text-white text-[13px] sm:text-[12.5px] font-semibold">See full menu</Link>
          </section>

          <section className="card p-5" aria-label="My timetable">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[13px] font-semibold flex items-center gap-2"><CalendarClock className="w-4 h-4 shrink-0" /> My classes • {todayTT.day}</h2>
              <span className="h-6 inline-flex items-center px-2.5 rounded-full bg-[#f5f5f7] border border-black/[0.04] text-[11px] font-medium whitespace-nowrap">from college</span>
            </div>
            {todayTT.periods.length === 0 ? (
              <p className="mt-3 rounded-xl bg-[#f5f5f7] border border-black/[0.04] p-3.5 text-[12.5px]">No classes today — holiday. Gate still closes at 10 PM.</p>
            ) : (
              <div className="mt-3 space-y-2">
                {todayTT.periods.map((p) => (
                  <div key={p.time + p.subject} className="min-h-[48px] flex items-center gap-3 rounded-xl border border-black/[0.06] px-3 py-2">
                    <span className="text-[11px] font-mono tabular-nums text-[#6e6e73] shrink-0 w-[92px]">{p.time}</span>
                    <div className="min-w-0"><div className="text-[12.5px] font-medium truncate">{p.subject}</div><div className="text-[11px] text-[#6e6e73] truncate">{p.room} • {p.faculty}</div></div>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-3 grid grid-cols-7 gap-1">
              {classTimetable.map((d, i) => (
                <div key={d.day} className={`rounded-lg border py-2 text-center ${i === todayIdx ? "bg-[#1d1d1f] text-white border-black" : "bg-[#f5f5f7] border-black/[0.04]"}`}>
                  <div className={`text-[10px] font-bold ${i === todayIdx ? "text-white/70" : "text-[#6e6e73]"}`}>{d.day}</div>
                  <div className="text-[10.5px] font-semibold tabular-nums mt-0.5">{d.periods.length === 0 ? "—" : d.periods.length}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-5" aria-label="Hostel timings">
            <h2 className="text-[13px] font-semibold flex items-center gap-2"><Clock3 className="w-4 h-4 shrink-0" /> Hostel timings</h2>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {hostelTimings.map((h) => (
                <div key={h.label} className="rounded-xl bg-[#f5f5f7] border border-black/[0.04] px-3 py-2.5">
                  <div className="text-[11px] text-[#6e6e73] leading-none">{h.label}</div>
                  <div className="text-[12.5px] font-semibold tabular-nums mt-1.5 leading-none">{h.time}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="card p-5" aria-label="My complaints">
            <h2 className="text-[13px] font-semibold">My complaints</h2>
            <div className="mt-3 space-y-2 text-[12px]">
              <div className="rounded-xl bg-[#f5f5f7] border border-black/[0.04] px-3 py-2.5"><div className="font-medium">AC not cooling — A-204</div><div className="text-[#6e6e73] mt-0.5">Being fixed • reply in 6h</div></div>
              <div className="rounded-xl bg-green-50 border border-green-200 px-3 py-2.5"><div className="font-medium">Washroom cleaning</div><div className="text-green-700 mt-0.5">Done in 4h ✓</div></div>
            </div>
            <Link href="/grievances" className="btn-press mt-3 h-10 sm:h-8 inline-flex items-center justify-center rounded-full bg-[#f5f5f7] border border-black/[0.06] text-[13px] sm:text-[12.5px] font-medium text-[#0071e3]">Write a complaint</Link>
          </section>

          <section className="card p-5" aria-label="My fees">
            <h2 className="text-[13px] font-semibold flex items-center gap-2"><Wallet className="w-4 h-4" /> My fees</h2>
            <div className="text-[12px] text-[#6e6e73] mt-1.5">Yearly ₹{myPayment.yearly.toLocaleString("en-IN")} • Paid ₹{myPayment.paid.toLocaleString("en-IN")}</div>
            <div className="mt-2.5 h-2 rounded-full bg-[#f5f5f7] overflow-hidden"><div className="h-full bg-[#34c759] rounded-full" style={{ width: `${pct}%` }} /></div>
            <div className="text-[11px] text-[#6e6e73] mt-1.5 tabular-nums">{pct}% paid • {myPayment.due}</div>
          </section>

          <section className="card p-5" aria-label="Rate hostel">
            <h2 className="text-[13px] font-semibold">Rate your hostel</h2>
            <div className="flex gap-1.5 mt-2.5" role="radiogroup" aria-label="Star rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} role="radio" aria-checked={rating === n} aria-label={`${n} star`} onClick={() => setRating(n)} className={`btn-press w-10 h-10 rounded-full grid place-items-center border ${rating >= n ? "bg-[#ff9500] text-white border-[#ff9500]" : "bg-white border-black/10"}`}><Star className="w-4 h-4" fill={rating >= n ? "white" : "none"} /></button>
              ))}
            </div>
            {rating > 0 && <p className="mt-2 text-[12px] font-medium text-green-700">Thanks! Your review will show publicly.</p>}
          </section>
        </div>
      </div>
    </div>
  )
}

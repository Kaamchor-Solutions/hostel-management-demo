"use client"
import type { ComponentType } from "react"
import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ChevronRight, ChevronLeft, LayoutDashboard, QrCode, UtensilsCrossed, Star, Users, Building2, ShieldCheck } from "lucide-react"

const STORAGE_KEY = "hostelos_guide_seen_v2"

type Step = {
  eyebrow: string
  title: string
  desc: string
  bullets: string[]
  where: string
  icon: ComponentType<{ className?: string; strokeWidth?: number }>
  visual: string
}

const steps: Step[] = [
  {
    eyebrow: "STEP 1 OF 5 • WELCOME",
    title: "All your hostels in one place",
    desc: "This demo shows how colleges can see hostel attendance, food, complaints and fees — without phone calls or registers.",
    bullets: ["4 hostels • 180 students • Sample data, click anything", "No more manual fee matching", "Works with your college software"],
    where: "You are on: Home",
    icon: LayoutDashboard,
    visual: "overview",
  },
  {
    eyebrow: "STEP 2 OF 5 • VIEWS",
    title: "See it as each person sees it",
    desc: "Tap a name at the top. The screen changes to show what that person would see. No login needed in this demo.",
    bullets: ["College Admin — sees everything", "Warden — attendance + complaints + food, plus fee reminders", "PG Owner — only his own buildings", "Student — only own details + class timetable"],
    where: "At the top: College Admin / Warden / PG Owner / Student",
    icon: Users,
    visual: "roles",
  },
  {
    eyebrow: "STEP 3 OF 5 • ATTENDANCE",
    title: "Student shows QR, attendance is marked",
    desc: "Each student has a QR on their phone. The guard scans it at the gate. The college sees it right away.",
    bullets: ["Tap ‘Try a Scan’ — a student turns Present", "College list updates at the same time", "No fake entries possible"],
    where: "On Home → Attendance box, and the Attendance page",
    icon: QrCode,
    visual: "qr",
  },
  {
    eyebrow: "STEP 4 OF 5 • DAILY WORK",
    title: "Food, complaints, fees & reviews",
    desc: "Everything a warden does daily — in simple boxes.",
    bullets: ["Food — weekly menu, who is eating, star ratings", "Complaints — with reply time, tap to close", "Fees — yearly plan, 92% matched by itself", "Hostel Reviews — like Google reviews, only real students"],
    where: "Food / Complaints / Fees boxes + Hostel Reviews",
    icon: UtensilsCrossed,
    visual: "ops",
  },
  {
    eyebrow: "STEP 5 OF 5 • TRY IT",
    title: "Show this in 30 seconds",
    desc: "Click along — everything works.",
    bullets: ["1) Tap ‘Try a Scan’ → see Present + college update", "2) Open a hostel page → show stars + enquiries", "3) Open Fees → show ‘92% matched by itself’"],
    where: "Tip: End on the black ‘For PG Owners’ box",
    icon: Star,
    visual: "try",
  },
]

export function OnboardingGuide() {
  const [open, setOpen] = useState(false)
  const [idx, setIdx] = useState(0)
  const [dontShow, setDontShow] = useState(false)

  useEffect(() => {
    const seen = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : "1"
    if (!seen) {
      const t = setTimeout(() => setOpen(true), 600)
      return () => clearTimeout(t)
    }
  }, [])

  const close = (persist = false) => {
    if (persist || dontShow) localStorage.setItem(STORAGE_KEY, "1")
    setOpen(false)
  }
  const next = () => {
    if (idx === steps.length - 1) close(true)
    else setIdx((i) => i + 1)
  }
  const prev = () => setIdx((i) => Math.max(0, i - 1))
  const skip = () => close(true)

  // Expose global opener for Header button + ESC to close
  useEffect(() => {
    ;window.openHostelGuide = () => { setIdx(0); setOpen(true) }
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
    window.addEventListener("keydown", onKey)
    return () => { delete window.openHostelGuide; window.removeEventListener("keydown", onKey) }
  }, [])

  const s = steps[idx]
  const Icon = s.icon

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-[#1d1d1f]/40 backdrop-blur-[6px]"
            onClick={() => close(false)}
          />
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="fixed inset-0 z-[90] grid place-items-center p-4 pointer-events-none"
          >
            <div
              className="pointer-events-auto w-full max-w-[880px] overflow-hidden rounded-[24px] bg-white shadow-[0_24px_80px_rgba(0,0,0,0.22)] border border-black/5 flex flex-col max-h-[92vh]"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
            >
              {/* Top bar — aligned */}
              <div className="min-h-[56px] py-2 shrink-0 flex items-center justify-between gap-3 px-5 sm:px-6 border-b border-black/[0.06] bg-[#fbfbfd]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#1d1d1f] text-white grid place-items-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold tracking-widest uppercase text-[#6e6e73] leading-none">{s.eyebrow}</div>
                    <div className="text-[12px] font-medium text-[#1d1d1f] leading-none mt-1 hidden sm:block">Quick tour • 30 seconds</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="hidden sm:inline-flex h-7 items-center px-2.5 rounded-full bg-white border border-black/5 text-[11px] font-medium text-[#6e6e73]">
                    {idx + 1} / {steps.length}
                  </span>
                  <button
                    onClick={skip}
                    aria-label="Skip guide"
                    className="btn-press h-8 inline-flex items-center gap-1.5 px-4 rounded-full bg-white border border-black/10 text-[12.5px] font-medium hover:bg-[#f5f5f7] transition-colors"
                  >
                    Skip <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-auto">
                <div className="grid md:grid-cols-[1.15fr_0.85fr] gap-0">
                  {/* Left — text */}
                  <div className="p-6 md:p-7">
                    <h2 className="text-[20px] font-semibold tracking-tight leading-7 text-[#1d1d1f]">{s.title}</h2>
                    <p className="text-[13px] leading-6 text-[#424245] mt-2">{s.desc}</p>
                    <ul className="mt-4 space-y-2">
                      {s.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5 text-[12.5px] leading-5">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1d1d1f] shrink-0" />
                          <span className="text-[#1d1d1f]">{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 rounded-xl bg-[#f5f5f7] border border-black/5 px-3 py-2.5 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-white border border-black/5 grid place-items-center shrink-0">
                        <Building2 className="w-3.5 h-3.5 text-[#6e6e73]" />
                      </span>
                      <span className="text-[11.5px] font-medium leading-4 text-[#424245]">{s.where}</span>
                    </div>
                  </div>

                  {/* Right — visual */}
                  <div className="bg-[#f5f5f7] border-t md:border-t-0 md:border-l border-black/5 p-5 md:p-6 flex flex-col">
                    <div className="rounded-2xl bg-white border border-black/5 shadow-sm overflow-hidden">
                      {s.visual === "overview" && (
                        <div className="p-4">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] font-semibold tracking-widest uppercase text-[#6e6e73]">What&apos;s inside</span>
                            <span className="h-6 inline-flex items-center px-2 rounded-full bg-[#0071e3] text-white text-[11px] font-semibold">Demo</span>
                          </div>
                          <div className="mt-3 grid grid-cols-2 gap-2">
                            {[
                              { l: "Attendance", d: "QR at gate" },
                              { l: "Food", d: "Menu + rating" },
                              { l: "Complaints", d: "With reply time" },
                              { l: "Fees", d: "Matched by itself" },
                            ].map((c) => (
                              <div key={c.l} className="rounded-xl bg-[#f5f5f7] border border-black/5 p-3">
                                <div className="text-[11px] font-semibold">{c.l}</div>
                                <div className="text-[11px] text-[#6e6e73]">{c.d}</div>
                              </div>
                            ))}
                          </div>
                          <div className="mt-3 rounded-xl bg-[#1d1d1f] text-white p-3 flex items-center justify-between">
                            <span className="text-[11px] font-semibold flex items-center gap-1.5"><Star className="w-3.5 h-3.5" /> Hostel Reviews</span>
                            <span className="text-[11px] opacity-70">Real students only</span>
                          </div>
                        </div>
                      )}
                      {s.visual === "roles" && (
                        <div className="p-4">
                          <div className="rounded-full bg-[#f5f5f7] p-1 flex gap-1">
                            {["College Admin", "Warden", "PG Owner", "Student"].map((r, i) => (
                              <span key={r} className={`flex-1 text-center py-1.5 rounded-full text-[10px] font-semibold ${i === 0 ? "bg-[#1d1d1f] text-white" : "bg-white border border-black/5"}`}>
                                {r.split(" ")[0]}
                              </span>
                            ))}
                          </div>
                          <div className="mt-3 space-y-2">
                            <div className="h-2 rounded-full bg-[#1d1d1f] w-[88%]" />
                            <div className="h-2 rounded-full bg-[#e8e8ed] w-[64%]" />
                            <div className="h-2 rounded-full bg-[#e8e8ed] w-[72%]" />
                          </div>
                          <div className="mt-3 rounded-xl bg-[#f5f5f7] p-3 text-[11px] leading-4 text-[#6e6e73]">Tip: Tap <b className="text-black">PG Owner</b> to see empty rooms — that&apos;s why reviews matter.</div>
                        </div>
                      )}
                      {s.visual === "qr" && (
                        <div className="p-4 flex flex-col items-center text-center">
                          <div className="w-[120px] h-[120px] rounded-xl bg-white border border-black/10 p-2 grid place-items-center">
                            <div className="w-full h-full rounded-lg bg-[#f5f5f7] grid grid-cols-7 gap-[2px] p-2">
                              {Array.from({ length: 49 }).map((_, i) => (
                                <div key={i} className={`rounded-sm ${i % 3 === 0 ? "bg-[#1d1d1f]" : "bg-white border border-black/5"}`} />
                              ))}
                            </div>
                          </div>
                          <div className="mt-3 text-[11px] font-semibold tracking-widest uppercase">Student QR • changes often</div>
                          <div className="mt-2 w-full rounded-xl bg-[#1d1d1f] text-white text-[11px] py-2">Sent to college ✓</div>
                          <div className="mt-2 text-[11px] text-[#6e6e73]">Tap the scan button — try it.</div>
                        </div>
                      )}
                      {s.visual === "ops" && (
                        <div className="p-4 grid grid-cols-2 gap-2">
                          {[
                            { t: "Tuesday food", v: "4.5★" },
                            { t: "Complaint #1042", v: "Being fixed" },
                            { t: "Yearly fee", v: "₹96k" },
                            { t: "Sector 9 PG", v: "★4.1 • 142 reviews" },
                          ].map((c) => (
                            <div key={c.t} className="rounded-xl border border-black/5 p-3 bg-[#fbfbfd]">
                              <div className="text-[11px] text-[#6e6e73]">{c.t}</div>
                              <div className="text-[12px] font-semibold">{c.v}</div>
                            </div>
                          ))}
                          <div className="col-span-2 rounded-xl bg-[#0071e3] text-white p-3 text-[11px] font-medium text-center">Reviews are public — only real students</div>
                        </div>
                      )}
                      {s.visual === "try" && (
                        <div className="p-4">
                          <div className="rounded-xl border border-black/5 overflow-hidden">
                            <div className="h-2 bg-[#1d1d1f]" />
                            <div className="p-3 space-y-1.5">
                              <div className="h-2.5 rounded-full bg-[#1d1d1f] w-[70%]" />
                              <div className="h-2 rounded-full bg-[#e8e8ed] w-[90%]" />
                              <div className="h-2 rounded-full bg-[#e8e8ed] w-[60%]" />
                            </div>
                          </div>
                          <ol className="mt-3 space-y-1.5 text-[11px] list-decimal list-inside text-[#424245]">
                            <li>Try a Scan</li>
                            <li>Open a hostel page</li>
                            <li>Open Fees</li>
                          </ol>
                          <div className="mt-3 rounded-full bg-green-50 border border-green-200 text-green-700 text-[11px] font-semibold px-3 py-1.5 text-center">Sample data — safe to click</div>
                        </div>
                      )}
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-[11px] text-[#6e6e73]">
                      <ShieldCheck className="w-3.5 h-3.5" /> <span>Linked to your college software</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer — aligned controls */}
              <div className="shrink-0 border-t border-black/[0.06] bg-white px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-[12px] text-[#6e6e73] cursor-pointer select-none">
                    <input type="checkbox" checked={dontShow} onChange={(e) => setDontShow(e.target.checked)} className="w-4 h-4 rounded border-black/20" />
                    Don’t show again
                  </label>
                  <div className="hidden sm:flex items-center gap-1.5">
                    {steps.map((_, i) => (
                      <span key={i} className={`h-1.5 rounded-full transition-all ${i === idx ? "w-6 bg-[#1d1d1f]" : i < idx ? "w-1.5 bg-[#1d1d1f]/40" : "w-1.5 bg-[#e8e8ed]"}`} />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={prev}
                    disabled={idx === 0}
                    className="btn-press h-9 inline-flex items-center gap-1.5 px-4 rounded-full border border-black/10 bg-white text-[12.5px] font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#f5f5f7]"
                  >
                    <ChevronLeft className="w-4 h-4" /> Back
                  </button>
                  <button onClick={next} className="btn-press h-9 inline-flex items-center gap-1.5 px-5 rounded-full bg-[#1d1d1f] text-white text-[12.5px] font-semibold hover:bg-black">
                    {idx === steps.length - 1 ? "Start exploring" : "Next"} <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {/* Mobile dots */}
              <div className="sm:hidden flex justify-center gap-1.5 pb-4 bg-white">
                {steps.map((_, i) => (
                  <span key={i} className={`h-1.5 rounded-full transition-all ${i === idx ? "w-6 bg-[#1d1d1f]" : "w-1.5 bg-[#e8e8ed]"}`} />
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

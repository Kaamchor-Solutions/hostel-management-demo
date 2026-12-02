"use client"
import { useState } from "react"
import { QrCode, Star, Smartphone, CalendarClock, Clock3 } from "lucide-react"
import { QrPattern } from "@/components/QrPattern"
import { PageHeader, Card, Pill } from "@/components/ui"
import { InitialsAvatar } from "@/components/Visuals"
import { useClientValue } from "@/lib/client-value"
import { classTimetable, hostelTimings } from "@/data"

export default function StudentPage(){
  const [rating,setRating]=useState(0)
  const todayIdx = useClientValue(() => (new Date().getDay()+6)%7, 0)
  const todayTT = classTimetable[todayIdx]
  return <div className="space-y-4 max-w-[920px] mx-auto">
    <PageHeader
      title="Student View — Mobile"
      subtitle="What the student sees: QR, attendance, food, complaints, fees."
      icon={<Smartphone className="w-4 h-4" />}
    />
    <div className="grid md:grid-cols-[320px_1fr] gap-4 items-start">
      <div className="mx-auto w-full max-w-[290px] rounded-[36px] border-[7px] border-black bg-black overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.18)]" aria-label="Phone preview">
        <div className="bg-[#fbfbfd] p-4">
          <div className="mx-auto w-20 h-1.5 rounded-full bg-black/10 mb-3" aria-hidden="true" />
          <div className="flex items-center gap-2.5">
            <InitialsAvatar name="Aarav Sharma" label="Aarav Sharma avatar" className="w-10 h-10 text-[13px]"/>
            <div className="min-w-0"><div className="text-[13px] font-semibold leading-tight truncate">Aarav Sharma</div><div className="text-[11px] text-[#6e6e73] leading-none mt-1">B.Tech CSE • 2nd Year • A-204</div></div>
          </div>
          <div className="mt-4 rounded-2xl bg-white border border-black/[0.06] p-3 text-center shadow-sm">
            <div className="w-full aspect-square rounded-xl bg-white grid place-items-center relative overflow-hidden border border-black/[0.04]">
              <QrPattern seed={21} />
              <div className="absolute inset-0 grid place-items-center"><div className="w-10 h-10 rounded-xl bg-white border border-black/10 shadow grid place-items-center"><QrCode className="w-5 h-5"/></div></div>
            </div>
            <div className="text-[10.5px] tracking-[0.1em] uppercase font-bold mt-2.5 leading-none">My Live QR • 00:27</div>
            <div className="text-[11px] text-[#6e6e73] leading-none mt-1">Show at PG gate</div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center tabular-nums">
            <div className="rounded-xl bg-green-50 border border-green-200 py-2.5"><div className="font-bold text-[13px] leading-none">24</div><div className="text-green-700 font-semibold text-[10.5px] leading-none mt-1">Present</div></div>
            <div className="rounded-xl bg-amber-50 border border-amber-200 py-2.5"><div className="font-bold text-[13px] leading-none">2</div><div className="text-amber-700 font-semibold text-[10.5px] leading-none mt-1">Late</div></div>
            <div className="rounded-xl bg-red-50 border border-red-200 py-2.5"><div className="font-bold text-[13px] leading-none">1</div><div className="text-red-600 font-semibold text-[10.5px] leading-none mt-1">Absent</div></div>
          </div>
          <div className="mt-3 rounded-xl bg-white border border-black/[0.06] p-3">
            <div className="text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[#6e6e73] leading-none">Today&apos;s Mess</div>
            <div className="text-[12px] leading-snug mt-1.5">Dinner: Dal Makhani + Rice • 4.3★</div>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        <Card className="p-5">
          <h2 className="text-[13px] font-semibold leading-tight">Rate your hostel</h2>
          <p className="text-[11.5px] text-[#6e6e73] mt-1">Verified-student badge appears after review.</p>
          <div className="h-10 flex items-center gap-1.5 mt-2" role="radiogroup" aria-label="Star rating">
            {[1,2,3,4,5].map(n=> <button key={n} role="radio" aria-checked={rating===n} aria-label={`${n} star`} onClick={()=>setRating(n)} className={`btn-press w-9 h-9 rounded-full grid place-items-center border shrink-0 ${rating>=n?"bg-[#ff9500] text-white border-[#ff9500]":"bg-white border-black/10 hover:bg-[#f5f5f7]"}`}><Star className="w-4 h-4" fill={rating>=n?"white":"none"}/></button>)}
          </div>
          {rating>0 && <div className="mt-1"><Pill tone="green">Thanks! Your review will show publicly.</Pill></div>}
        </Card>
        <Card className="p-5">
          <h2 className="text-[13px] font-semibold leading-tight">My Complaints</h2>
          <div className="mt-3 space-y-2 text-[12px]">
            <div className="min-h-[52px] py-2 rounded-xl bg-[#f5f5f7] border border-black/[0.04] px-3 flex flex-col justify-center"><div className="font-medium leading-tight">AC not cooling — A-204</div><div className="text-[#6e6e73] leading-none mt-1">In Progress • reply in 6h</div></div>
            <div className="min-h-[52px] py-2 rounded-xl bg-green-50 border border-green-200 px-3 flex flex-col justify-center"><div className="font-medium leading-tight">Washroom cleaning</div><div className="text-green-700 leading-none mt-1">Resolved in 4h ✓</div></div>
          </div>
        </Card>
        <Card className="p-5">
          <h2 className="text-[13px] font-semibold leading-tight">Yearly Fee</h2>
          <div className="text-[12px] text-[#6e6e73] leading-snug mt-1.5">Aryabhatta Bhawan • Sharing • Yearly ₹96,000 (2 parts)</div>
          <div className="mt-3 flex flex-wrap items-center gap-2"><Pill tone="green">Part 1 paid • ₹48,000</Pill><span className="text-[11px] text-[#6e6e73] tabular-nums">Due 15 Oct 2026</span></div>
          <div className="mt-3 h-2 rounded-full bg-[#f5f5f7] overflow-hidden"><div className="h-full w-1/2 bg-[#34c759] rounded-full"/></div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[13px] font-semibold leading-tight flex items-center gap-2"><CalendarClock className="w-4 h-4 shrink-0" /> My classes • {todayTT.day}</h2>
            <span className="text-[11px] text-[#6e6e73]">from college</span>
          </div>
          {todayTT.periods.length === 0 ? (
            <p className="mt-3 rounded-xl bg-[#f5f5f7] border border-black/[0.04] p-3.5 text-[12.5px]">No classes today — holiday.</p>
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
        </Card>
        <Card className="p-5">
          <h2 className="text-[13px] font-semibold leading-tight flex items-center gap-2"><Clock3 className="w-4 h-4 shrink-0" /> Hostel timings</h2>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {hostelTimings.map((h) => (
              <div key={h.label} className="rounded-xl bg-[#f5f5f7] border border-black/[0.04] px-3 py-2.5">
                <div className="text-[11px] text-[#6e6e73] leading-none">{h.label}</div>
                <div className="text-[12.5px] font-semibold tabular-nums mt-1.5 leading-none">{h.time}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  </div>
}

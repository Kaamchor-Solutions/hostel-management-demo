"use client"
import { attendanceToday, lmsLogs } from "@/data"
import { useState, useEffect, useRef } from "react"
import { QrCode, ScanLine, CheckCircle2 } from "lucide-react"
import { PageHeader, Card, Pill, PrimaryButton } from "@/components/ui"
import { useRole } from "@/components/RoleContext"
import { OWNER_HOSTEL_NAMES, myProfile, myAttendance } from "@/lib/roles"
import { myAttendanceWeek } from "@/data"
import Link from "next/link"

export default function AttendancePage(){
  const { role } = useRole()
  // A new role starts from that role's list: remount instead of syncing state in an effect
  return <AttendanceView key={role}/>
}

function AttendanceView(){
  const { role } = useRole()
  const isOwner = role === "PG Owner"
  const isStudent = role === "Student"
  const baseList = isOwner ? attendanceToday.filter((a) => OWNER_HOSTEL_NAMES.includes(a.hostel)) : attendanceToday
  const [list,setList]=useState(baseList)
  const [logs,setLogs]=useState(lmsLogs)
  const [toast,setToast]=useState<string|null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>|null>(null)
  useEffect(()=>()=>{ if(timer.current) clearTimeout(timer.current)},[])

  const showToast=(m:string)=>{ setToast(m); if(timer.current) clearTimeout(timer.current); timer.current=setTimeout(()=>setToast(null),2200) }

  const scan=()=>{
    const target=list.find(l=>l.status==="Absent") || list.find(l=>l.status!=="Present")
    if(!target){ setList(baseList); showToast("Demo reset"); return }
    setList(prev=> prev.map(p=> p.studentId===target.studentId ? {...p, status:"Present" as const, time: new Date().toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'})}: p))
    setLogs(prev=> [{time:new Date().toLocaleTimeString(), endpoint:"College list", payload:`${target.name}`, status:200, msg:`${target.name} is Present — college can see`}, ...prev.slice(0,6)])
    showToast(`${target.name} is Present — college can see`)
  }

  if (isStudent) {
    return (
      <div className="space-y-4 max-w-[640px]">
        <PageHeader
          title="My Attendance"
          subtitle="Marked by QR at the gate. Your college and parents can see this."
          icon={<QrCode className="w-4 h-4" />}
        />
        <Card className="p-5 sm:p-6 text-center">
          <div className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#6e6e73]">Today</div>
          <div className={`mt-3 h-9 inline-flex items-center px-5 rounded-full text-[14px] font-semibold border ${myAttendance.status === "Present" ? "bg-green-50 text-green-700 border-green-200" : "bg-amber-50 text-amber-700 border-amber-200"}`}>{myAttendance.status} • {myAttendance.time}</div>
          <div className="text-[12px] text-[#6e6e73] mt-2">{myProfile.name} • {myProfile.course}</div>
          <div className="mt-5 grid grid-cols-7 gap-1.5">
            {myAttendanceWeek.map((d) => (
              <div key={d.d} className={`rounded-xl border py-2.5 text-center ${d.s === "P" ? "bg-green-50 border-green-200" : d.s === "L" ? "bg-amber-50 border-amber-200" : "bg-red-50 border-red-200"}`}>
                <div className="text-[10px] font-bold text-[#6e6e73]">{d.d}</div>
                <div className={`text-[13px] font-bold mt-1 ${d.s === "P" ? "text-green-700" : d.s === "L" ? "text-amber-700" : "text-red-600"}`}>{d.s}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center tabular-nums">
            <div className="rounded-xl bg-[#f5f5f7] py-2.5"><div className="font-bold text-[15px]">24</div><div className="text-[11px] text-[#6e6e73] mt-0.5">Present</div></div>
            <div className="rounded-xl bg-[#f5f5f7] py-2.5"><div className="font-bold text-[15px]">2</div><div className="text-[11px] text-[#6e6e73] mt-0.5">Late</div></div>
            <div className="rounded-xl bg-[#f5f5f7] py-2.5"><div className="font-bold text-[15px]">1</div><div className="text-[11px] text-[#6e6e73] mt-0.5">Absent</div></div>
          </div>
          <Link href="/student" className="btn-press mt-5 h-10 sm:h-9 inline-flex items-center justify-center px-6 rounded-full bg-[#1d1d1f] text-white text-[13px] font-semibold">Open my app</Link>
        </Card>
      </div>
    )
  }

  return <div className="space-y-4">
    {toast && <div role="status" className="fixed top-[96px] left-1/2 -translate-x-1/2 glass rounded-full px-5 h-9 inline-flex items-center gap-2 text-[13px] font-medium leading-none shadow-xl border border-black/[0.06] z-[60]"><CheckCircle2 className="w-4 h-4 text-green-600 shrink-0"/>{toast}</div>}
    <PageHeader
      title="Attendance"
      subtitle={isOwner ? "Only your 2 PGs are shown here. Every scan goes to the college list." : "Every scan goes to the college list. Works even without internet at the gate."}
      icon={<QrCode className="w-4 h-4" />}
      actions={<><PrimaryButton onClick={scan}><ScanLine className="w-4 h-4 shrink-0"/> Try a Scan</PrimaryButton><Pill tone="green"><span className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5"/> College Connected</span></Pill></>}
    />
    {isOwner && <div className="rounded-2xl bg-[#0071e3]/10 border border-[#0071e3]/20 px-4 h-10 flex items-center text-[12.5px] font-medium text-[#0071e3]">Showing your PGs only — Uptown Sector 9 + Scholar Residency</div>}
    <div className="grid lg:grid-cols-[1.5fr_0.8fr] gap-4">
      <Card className="overflow-hidden flex flex-col">
        <div className="h-9 px-4 flex items-center border-b border-black/[0.06] bg-[#f5f5f7] text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[#6e6e73] leading-none shrink-0">Today • {isOwner ? "My PGs" : "All hostels"}</div>
        <div className="divide-y divide-black/[0.04] flex-1">
          {list.map(a=>(
            <div key={a.studentId} className="min-h-[52px] py-2 flex items-center gap-3 px-4">
              <span className="w-8 h-8 rounded-full bg-[#f5f5f7] border border-black/[0.04] grid place-items-center text-[11px] font-semibold tabular-nums leading-none shrink-0">{a.studentId.slice(-2)}</span>
              <div className="flex-1 min-w-0"><div className="text-[13px] font-medium leading-tight truncate">{a.name}</div><div className="text-[11px] text-[#6e6e73] leading-none mt-1 truncate">{a.hostel}</div></div>
              <span className="text-[12px] font-mono tabular-nums leading-none shrink-0">{a.time}</span>
              <span className={`h-6 inline-flex items-center px-2.5 rounded-full text-[11px] font-semibold border leading-none shrink-0 whitespace-nowrap ${a.status==="Present"?"bg-green-50 text-green-700 border-green-200": a.status==="Late"?"bg-amber-50 text-amber-700 border-amber-200": a.status==="Absent"?"bg-red-50 text-red-600 border-red-200":"bg-white border-black/[0.06]"}`}>{a.status}</span>
            </div>
          ))}
        </div>
      </Card>
      <section className="rounded-2xl bg-[#1d1d1f] text-white p-5 flex flex-col border border-black" aria-label="College updates">
        <h2 className="text-[13px] font-semibold leading-tight">College Updates</h2>
        <p className="text-[11px] text-white/60 mt-1">Sent to college by itself</p>
        <div className="mt-4 text-[12px] flex-1 min-h-[180px]" aria-live="polite">
          {logs.map((l,i)=> <div key={`${l.time}-${i}`} className="min-h-[28px] py-1.5 flex items-center gap-2 border-b border-white/10 last:border-0"><span className="text-white/50 tabular-nums text-[11px] leading-none shrink-0">{l.time}</span><span className="truncate leading-snug">{l.msg}</span></div>)}
        </div>
        <div className="mt-4 rounded-xl bg-white/10 border border-white/10 p-3 text-[11px] leading-relaxed">Goes to: college list • Names update every 15 min</div>
      </section>
    </div>
  </div>
}

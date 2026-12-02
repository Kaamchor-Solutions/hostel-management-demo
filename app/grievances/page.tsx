"use client"
import { grievances } from "@/data"
import { useState, useEffect, useRef } from "react"
import { MessageSquareWarning, Plus, CheckCircle2 } from "lucide-react"
import { PageHeader, Card, Pill } from "@/components/ui"
import { useRole } from "@/components/RoleContext"
import { OWNER_HOSTEL_NAMES, myProfile } from "@/lib/roles"

export default function GrievancesPage(){
  const { role } = useRole()
  // A new role starts from that role's list: remount instead of syncing state in an effect
  return <GrievancesView key={role}/>
}

function GrievancesView(){
  const { role } = useRole()
  const isOwner = role === "PG Owner"
  const isStudent = role === "Student"
  const base = isStudent
    ? grievances.filter((g) => g.student === myProfile.name)
    : isOwner ? grievances.filter((g) => OWNER_HOSTEL_NAMES.includes(g.hostel)) : grievances
  const [list,setList]=useState(base)
  const [filter,setFilter]=useState("All")
  const [toast,setToast]=useState<string|null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>|null>(null)
  useEffect(()=>()=>{ if(timer.current) clearTimeout(timer.current)},[])
  const filtered = filter==="All" ? list : list.filter(g=>g.status===filter)
  const writeComplaint=()=>{
    const n = 1043 + list.length
    setList((prev)=> [{ id: `GRV-${n}`, student: myProfile.name, hostel: "Aryabhatta Bhawan", category: "General", title: "New complaint — tap Done to test", priority: "Medium", status: "Open" as const, sla: "24h left", created: "Just now", assignee: "Warden" }, ...prev])
    setFilter("All")
    setToast("Complaint sent to your warden")
    if(timer.current) clearTimeout(timer.current)
    timer.current=setTimeout(()=>setToast(null),2400)
  }
  return <div className="space-y-4">
    {toast && <div role="status" className="fixed top-[96px] left-1/2 -translate-x-1/2 glass rounded-full px-5 h-9 inline-flex items-center gap-2 text-[13px] font-medium leading-none shadow-xl border border-black/[0.06] z-[60]"><CheckCircle2 className="w-4 h-4 text-green-600 shrink-0"/>{toast}</div>}
    <PageHeader
      title={isStudent ? "My Complaints" : "Complaints"}
      subtitle={isStudent ? "Only you and your warden see these." : isOwner ? "Only your 2 PGs are shown here." : "Every complaint has a reply time. Nothing gets lost."}
      icon={<MessageSquareWarning className="w-4 h-4" />}
      actions={
        <div className="flex items-center gap-1 bg-[#f5f5f7] border border-black/[0.04] p-1 rounded-full h-8" role="tablist" aria-label="Ticket status filter">
          {["All","Open","In Progress","Resolved"].map(f=> <button key={f} role="tab" aria-selected={filter===f} onClick={()=>setFilter(f)} className={`btn-press h-6 inline-flex items-center px-3 rounded-full text-[12px] font-medium leading-none whitespace-nowrap ${filter===f?"bg-white shadow-sm border border-black/[0.06]":"text-[#6e6e73] hover:text-black"}`}>{f}</button>)}
        </div>
      }
    />
    {isOwner && <div className="rounded-2xl bg-[#0071e3]/10 border border-[#0071e3]/20 px-4 h-10 flex items-center text-[12.5px] font-medium text-[#0071e3]">Showing your PGs only — Uptown Sector 9 + Scholar Residency</div>}
    {isStudent && <button onClick={writeComplaint} className="btn-press h-11 sm:h-10 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0071e3] text-white text-[13px] font-semibold hover:bg-[#0077ed]"><Plus className="w-4 h-4" /> Write a complaint</button>}
    {filtered.length === 0 ? (
      <Card className="p-10 text-center">
        <div className="text-[14px] font-semibold">All clear — no {filter.toLowerCase()} complaints</div>
        <p className="text-[12.5px] text-[#6e6e73] mt-1">No complaints here.</p>
      </Card>
    ) : (
      <div className="grid md:grid-cols-2 gap-3">
        {filtered.map(g=>(
          <Card key={g.id} className="p-4 flex flex-col">
            <div className="flex items-center gap-2">
              <span className="h-6 inline-flex items-center font-mono bg-[#f5f5f7] border border-black/[0.04] px-2 rounded-full text-[11px] tabular-nums leading-none">{g.id}</span>
              <span className="h-6 inline-flex items-center px-2 rounded-full border border-black/[0.06] bg-white text-[11px] leading-none whitespace-nowrap">{g.category}</span>
              <span className="ml-auto"><Pill tone={g.priority==="High"?"red":"amber"}>{g.priority}</Pill></span>
            </div>
            <div className="text-[14px] font-semibold leading-snug mt-3">{g.title}</div>
            <div className="text-[12px] text-[#6e6e73] leading-none mt-1.5 truncate">{g.student} • {g.hostel} • {g.created}</div>
            <div className="mt-3 pt-3 border-t border-black/[0.04] flex items-center gap-2">
              <Pill tone={g.status==="Resolved"?"green":g.status==="In Progress"?"amber":"neutral"}>{g.status} • {g.sla}</Pill>
              {g.status!=="Resolved" && <button onClick={()=> setList(prev=> prev.map(p=> p.id===g.id? {...p, status:"Resolved" as const, sla:"Done just now"}: p))} className="btn-press ml-auto h-7 inline-flex items-center px-3 rounded-full bg-[#0071e3]/10 text-[#0071e3] text-[12px] font-semibold leading-none hover:bg-[#0071e3]/15 whitespace-nowrap">Done →</button>}
            </div>
          </Card>
        ))}
      </div>
    )}
  </div>
}

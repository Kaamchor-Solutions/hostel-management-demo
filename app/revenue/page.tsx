"use client"
import { payments } from "@/data"
import { useState, useEffect, useRef } from "react"
import { Wallet, CheckCircle2, BellRing } from "lucide-react"
import { PageHeader, Card, Pill } from "@/components/ui"
import { useRole } from "@/components/RoleContext"
import { OWNER_HOSTEL_NAMES, myPayment, feeFollowUps } from "@/lib/roles"

export default function RevenuePage(){
  const { role } = useRole()
  const isOwner = role === "PG Owner"
  const isStudent = role === "Student"
  const isWarden = role === "Warden"
  const rows = isOwner ? payments.filter((p) => OWNER_HOSTEL_NAMES.includes(p.hostel)) : payments
  const [mode,setMode]=useState("Yearly")
  const [toast,setToast]=useState<string|null>(null)
  const timer = useRef<ReturnType<typeof setTimeout>|null>(null)
  useEffect(()=>()=>{ if(timer.current) clearTimeout(timer.current)},[])
  const remind=(name:string)=>{
    setToast(`Reminder noted for ${name.split(" ")[0]} (demo)`)
    if(timer.current) clearTimeout(timer.current)
    timer.current=setTimeout(()=>setToast(null),2400)
  }

  if (isStudent) {
    const pct = Math.round((myPayment.paid / myPayment.yearly) * 100)
    return (
      <div className="space-y-4 max-w-[640px]">
        <PageHeader title="My Fees" subtitle="Your yearly hostel fee. Receipts come here." icon={<Wallet className="w-4 h-4" />} />
        <Card className="p-5 sm:p-6">
          <div className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#6e6e73]">Yearly fee • Sharing room</div>
          <div className="text-[24px] font-semibold tabular-nums mt-2">₹{myPayment.yearly.toLocaleString("en-IN")}</div>
          <div className="text-[12.5px] text-[#6e6e73] mt-1">Paid ₹{myPayment.paid.toLocaleString("en-IN")} • Left ₹{(myPayment.yearly - myPayment.paid).toLocaleString("en-IN")}</div>
          <div className="mt-3 h-2.5 rounded-full bg-[#f5f5f7] overflow-hidden"><div className="h-full bg-[#34c759] rounded-full" style={{ width: `${pct}%` }} /></div>
          <div className="mt-3 flex flex-wrap items-center gap-2"><Pill tone="green">Part 1 paid • UPI</Pill><span className="text-[12px] text-[#6e6e73] tabular-nums">Part 2 due {myPayment.due}</span></div>
        </Card>
      </div>
    )
  }

  if (isWarden) {
    const totalLeft = feeFollowUps.reduce((s, p) => s + (p.yearly - p.paid), 0)
    return (
      <div className="space-y-4">
        {toast && <div role="status" className="fixed top-[96px] left-1/2 -translate-x-1/2 glass rounded-full px-5 h-9 inline-flex items-center gap-2 text-[13px] font-medium leading-none shadow-xl border border-black/[0.06] z-[60]"><CheckCircle2 className="w-4 h-4 text-green-600 shrink-0"/>{toast}</div>}
        <PageHeader title="Fee Follow-ups" subtitle="Students to remind. Full accounts stay with the college office." icon={<Wallet className="w-4 h-4" />} />
        <div className="grid grid-cols-2 gap-3 max-w-[640px]">
          <Card className="p-4"><div className="text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[#6e6e73]">To remind</div><div className="text-[22px] font-semibold tabular-nums mt-2">{feeFollowUps.length} students</div></Card>
          <Card className="p-4"><div className="text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[#6e6e73]">Balance left</div><div className="text-[22px] font-semibold tabular-nums mt-2">₹{(totalLeft / 100000).toFixed(2)} L</div></Card>
        </div>
        <Card className="overflow-hidden max-w-[720px]">
          <div className="divide-y divide-black/[0.04]">
            {feeFollowUps.map((p) => (
              <div key={p.student} className="min-h-[56px] px-4 py-2.5 flex items-center gap-3">
                <div className="flex-1 min-w-0"><div className="text-[13px] font-medium truncate">{p.student}</div><div className="text-[11px] text-[#6e6e73] truncate">{p.hostel} • left ₹{(p.yearly - p.paid).toLocaleString("en-IN")} • {p.due}</div></div>
                <button onClick={() => remind(p.student)} className="btn-press h-8 inline-flex items-center gap-1.5 px-3.5 rounded-full bg-[#f5f5f7] border border-black/[0.06] text-[12px] font-semibold whitespace-nowrap"><BellRing className="w-3.5 h-3.5" /> Remind</button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    )
  }
  return <div className="space-y-4">
    <PageHeader
      title="Fees — Yearly Plan First"
      subtitle={isOwner ? "Only your 2 PGs are shown here. Most pay yearly in 2 parts." : "Most pay yearly in 2 parts. Weekly trial available. Pay by UPI, bank or link. Matched by itself."}
      icon={<Wallet className="w-4 h-4" />}
      actions={
        <div className="flex items-center bg-[#f5f5f7] border border-black/[0.04] p-1 rounded-full h-8" role="tablist" aria-label="Billing period">
          {[["Yearly","Yearly"],["Monthly","Monthly"],["Weekly","Flexi"]].map(([label])=> <button key={label} role="tab" aria-selected={mode===label} onClick={()=>setMode(label)} className={`btn-press h-6 inline-flex items-center px-3 rounded-full text-[12px] font-medium leading-none whitespace-nowrap ${mode===label?"bg-[#1d1d1f] text-white":"text-[#6e6e73] hover:text-black"}`}>{label}</button>)}
        </div>
      }
    />
    {isOwner && <div className="rounded-2xl bg-[#0071e3]/10 border border-[#0071e3]/20 px-4 h-10 flex items-center text-[12.5px] font-medium text-[#0071e3]">Showing your PGs only — Uptown Sector 9 + Scholar Residency</div>}
    <Card className="overflow-hidden">
      <div className="h-9 px-4 bg-[#f5f5f7] border-b border-black/[0.04] flex items-center justify-between gap-2">
        <span className="text-[10.5px] tracking-[0.08em] uppercase font-semibold text-[#6e6e73] leading-none">Yearly fees • {mode} view</span>
        <Pill tone="green">92% matched</Pill>
      </div>
      <div className="overflow-x-auto overscroll-x-contain touch-pan-x">
        <table className="w-full min-w-[620px] text-left text-[13px]">
          <thead className="bg-white text-[10.5px] tracking-[0.08em] uppercase text-[#6e6e73] border-b border-black/[0.06]"><tr className="h-9"><th scope="col" className="px-4 font-semibold leading-none">Student</th><th scope="col" className="px-3 leading-none">Yearly Fee</th><th scope="col" className="px-3 leading-none">Paid By</th><th scope="col" className="px-3 leading-none">Status</th><th scope="col" className="px-3 leading-none text-right">Matched?</th></tr></thead>
          <tbody className="divide-y divide-black/[0.04]">
            {rows.map(p=>(
              <tr key={p.student} className="hover:bg-[#fbfbfd] transition-colors">
                <td className="px-4 py-3"><div className="font-medium leading-tight">{p.student}</div><div className="text-[11px] text-[#6e6e73] leading-none mt-1 truncate">{p.hostel} • {p.plan.replace("Flexi", "Weekly trial")}</div></td>
                <td className="px-3 py-3 font-mono tabular-nums leading-none whitespace-nowrap">₹{p.yearly.toLocaleString("en-IN")}</td>
                <td className="px-3 py-3"><span className="h-6 inline-flex items-center px-2 rounded-full bg-[#f5f5f7] border border-black/[0.04] text-[11px] leading-none whitespace-nowrap">{p.mode.replace("PG Linkage", "Online link")}</span></td>
                <td className="px-3 py-3"><span className={`h-6 inline-flex items-center px-2.5 rounded-full text-[11px] font-semibold border leading-none whitespace-nowrap ${p.status==="Paid"?"bg-green-50 text-green-700 border-green-200": p.status==="Overdue"?"bg-red-50 text-red-600 border-red-200":"bg-white border-black/[0.06]"}`}>{p.status === "Flexi" ? "Weekly trial" : p.status === "Partial" ? "Half paid" : p.status === "Overdue" ? "Late" : p.status}</span></td>
                <td className="px-3 py-3 text-[11px] leading-none text-right whitespace-nowrap"><span className={p.reconciled?"text-green-600":"text-amber-700"}>{p.reconciled?"● Yes":"○ To check"}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
    <section className="rounded-2xl bg-[#1d1d1f] text-white p-5 sm:p-6 grid sm:grid-cols-3 gap-5 border border-black" aria-label="Payment modes">
      {[["UPI","42%","UPI — matched by itself"],["Bank","33%","Bank transfer — matched"],["Online Link","25%","Pay with a link"]].map(([k,v,d])=>(
        <div key={k}><div className="text-[10.5px] tracking-[0.08em] uppercase text-white/60 font-semibold leading-none">{k}</div><div className="text-[20px] font-semibold tabular-nums mt-2 leading-none">{v}</div><div className="text-[11px] text-white/70 leading-snug mt-1.5">{d}</div></div>
      ))}
    </section>
  </div>
}

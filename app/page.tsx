"use client"
import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { hostels, attendanceToday, messMenu, grievances, payments, lmsLogs, kpis, students } from "@/data"
import { useRole } from "@/components/RoleContext"
import { WardenView, PgOwnerView, StudentView } from "@/components/RoleViews"
import { QrPattern } from "@/components/QrPattern"
import { QrCode, ScanLine, CheckCircle2, Wallet, Star, AlertCircle, UtensilsCrossed, Building2, TrendingUp, ArrowUpRight, ChevronRight, Download, RefreshCw, Users, ShieldCheck, GraduationCap } from "lucide-react"
import { HostelCover, InitialsAvatar } from "@/components/Visuals"
import { useClientValue } from "@/lib/client-value"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, AreaChart, Area, Tooltip } from "recharts"

const occupancyData = hostels.map(h=>({name:h.name.split("—")[0].trim().split(" ")[0], full: h.name, occ: Math.round(h.occupancy/h.capacity*100), vacant: h.capacity - h.occupancy}))
const revenueTrend = [
  { m:"Jul", v: 42 }, { m:"Aug", v: 58 }, { m:"Sep", v: 52 }, { m:"Oct", v: 67 }, { m:"Nov", v: 71 }, { m:"Dec", v: 87 },
]
const attendanceWeek = [
  { d:"Mon", p: 94 }, { d:"Tue", p: 96 }, { d:"Wed", p: 92 }, { d:"Thu", p: 95 }, { d:"Fri", p: 88 }, { d:"Sat", p: 91 }, { d:"Sun", p: 93 },
]

function occupancyTone(occ: number){
  if (occ < 65) return "bg-red-500"
  if (occ < 85) return "bg-amber-500"
  return "bg-[#1d1d1f]"
}

export default function Overview(){
  const {role}=useRole()
  const [qrActive,setQrActive]=useState(false)
  const [scanned,setScanned]=useState<string|null>(null)
  const [logs,setLogs]=useState(lmsLogs)
  const [attendance,setAttendance]=useState(attendanceToday)
  const [optIn,setOptIn]=useState(168)
  const [grievanceList,setGrievanceList]=useState(grievances)
  const [showToast,setShowToast]=useState<string|null>(null)
  // Render the date only on the client, so hydration matches the server HTML
  const todayLabel = useClientValue(()=>`Today • ${new Date().toLocaleDateString("en-IN",{day:'numeric', month:'short'})}`, "Today")
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)


  const toast=(msg:string)=>{
    setShowToast(msg)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(()=>setShowToast(null),2800)
  }
  useEffect(()=>()=>{ if (toastTimer.current) clearTimeout(toastTimer.current) },[])

  if (role === "Warden") return <WardenView />
  if (role === "PG Owner") return <PgOwnerView />
  if (role === "Student") return <StudentView />

  const simulateScan=()=>{
    if (qrActive) return
    // Cycle: Absent → Late → already-present (reset demo after all present)
    const target = attendance.find(a=>a.status==="Absent") || attendance.find(a=>a.status==="Late" && a.time==="—" ) || attendance.find(a=>a.status!=="Present")
    if(!target){
      // All present — reset for repeatable pitch demo
      setAttendance(attendanceToday)
      setScanned(null)
      toast("Demo reset")
      return
    }
    setQrActive(true)
    setTimeout(()=>{
      setScanned(target.name)
      setAttendance(prev=> prev.map(a=> a.name===target.name ? {...a, status:"Present" as const, time:new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}), lms:"Synced"}: a))
      setLogs(prev=> [{time: new Date().toLocaleTimeString([],{hour:'2-digit', minute:'2-digit', second:'2-digit'}), endpoint:"College list", payload:`${target.name} • ${target.hostel}`, status:200, msg:`${target.name} is Present — college can see`}, ...prev.slice(0,5)])
      setQrActive(false)
      toast(`✓ ${target.name} is Present — college can see`)
    },1100)
  }

  const resolveGrievance=(id:string)=>{
    setGrievanceList(prev=> prev.map(g=> g.id===id? {...g, status:"Resolved", sla:"Resolved just now"}: g))
    toast("Marked done")
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      {showToast && <div role="status" className="fixed top-[96px] left-1/2 -translate-x-1/2 glass rounded-full px-5 h-9 inline-flex items-center gap-2 text-[13px] font-medium shadow-xl border border-black/[0.06] z-[60] max-w-[90vw]"><CheckCircle2 className="w-4 h-4 text-green-600 shrink-0"/><span className="truncate">{showToast}</span></div>}

      {/* Hero — pitch framing */}
      <motion.section initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="rounded-2xl bg-[#1d1d1f] text-white p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="min-w-0">
          <div className="text-[10.5px] font-semibold tracking-[0.12em] text-white/60 uppercase leading-none">You are seeing • {role} {role==="College Admin" && "— Demo"}</div>
          <h1 className="text-[20px] sm:text-[22px] font-semibold tracking-tight leading-tight mt-2">All your hostels in one place</h1>
          <p className="text-[12.5px] sm:text-[13px] text-white/70 leading-relaxed mt-2 max-w-[720px]">QR Attendance → college • Food • Complaints & Hostel Reviews • Yearly fees matched by itself. No manual work.</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden sm:inline-flex h-8 items-center gap-2 bg-white text-black px-4 rounded-full text-[12px] font-semibold leading-none whitespace-nowrap">Demo • Sample data <ArrowUpRight className="w-3.5 h-3.5 shrink-0"/></span>
          <span className="inline-flex h-8 items-center px-3 rounded-full bg-white/10 border border-white/10 text-[11px] font-medium leading-none whitespace-nowrap">For Colleges</span>
        </div>
      </motion.section>

      {/* KPI Grid */}
      <section aria-label="Key metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          {k:"Students", v: String(kpis.totalStudents), sub:"In 4 hostels", icon: Users, accent:"bg-[#1d1d1f]"},
          {k:"Present Today", v: kpis.attendanceToday, sub:`${kpis.present} present • ${kpis.late} late`, icon: CheckCircle2, accent:"bg-[#0071e3]"},
          {k:"Fees Collected", v: kpis.revenueCollected, sub:`${kpis.collectionPct}% • ₹2.45 Cr expected`, icon: Wallet, accent:"bg-[#34c759]"},
          {k:"Hostel Rating", v: `${kpis.avgRating} / 5`, sub:"349 student reviews", icon: Star, accent:"bg-[#ff9500]"},
        ].map((c,i)=>(
          <motion.div key={c.k} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:i*0.06}} className="card p-4 flex flex-col gap-4">
            <div className="h-8 flex items-center justify-between">
              <div className={`w-8 h-8 rounded-full ${c.accent} flex items-center justify-center text-white shrink-0`}><c.icon className="w-4 h-4"/></div>
              <span className="h-6 inline-flex items-center px-2.5 rounded-full bg-[#f5f5f7] border border-black/[0.04] text-[#6e6e73] text-[11px] font-medium leading-none">Live</span>
            </div>
            <div>
              <div className="text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[#6e6e73] leading-none">{c.k}</div>
              <div className="text-[20px] sm:text-[22px] font-semibold tracking-tight leading-none mt-2 tabular-nums">{c.v}</div>
              <div className="text-[12px] text-[#6e6e73] leading-none mt-2 truncate">{c.sub}</div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Attendance + QR + Occupancy */}
      <div className="grid lg:grid-cols-3 gap-3 sm:gap-4">
        <motion.section initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.2}} className="lg:col-span-2 card overflow-hidden flex flex-col" aria-label="Attendance">
          <div className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/[0.06]">
            <div className="min-w-0 flex flex-col justify-center">
              <h2 className="text-[15px] font-semibold tracking-tight leading-tight flex items-center gap-2"><QrCode className="w-4 h-4 shrink-0"/> Attendance — QR at PG</h2>
              <p className="text-[12px] text-[#6e6e73] leading-snug mt-1">Outside campus • Pushed to college • QR gate at each PG</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline-flex h-7 items-center px-2.5 rounded-full bg-green-50 text-green-700 border border-green-200 text-[11px] font-semibold leading-none whitespace-nowrap">● Sent to college 94%</span>
              <button onClick={simulateScan} disabled={qrActive} className="btn-press h-10 sm:h-8 flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#1d1d1f] text-white px-4 rounded-full text-[13px] sm:text-[12.5px] font-semibold leading-none hover:bg-black disabled:opacity-60 whitespace-nowrap"><ScanLine className="w-4 h-4 shrink-0"/>{qrActive?"Scanning…":"Try a Scan"}</button>
            </div>
          </div>
          <div className="p-4 grid md:grid-cols-[1.35fr_0.85fr] gap-4 flex-1 min-w-0">
            <div className="min-w-0">
              <div className="h-6 flex items-center justify-between gap-2">
                <span className="text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[#6e6e73] leading-none">{todayLabel}</span>
                <span className="h-6 inline-flex items-center px-2 rounded-full bg-[#f5f5f7] border border-black/[0.04] text-[11px] text-[#6e6e73] leading-none whitespace-nowrap">Hostel • Course</span>
              </div>
              <div className="mt-3 rounded-xl border border-black/[0.06] overflow-hidden overflow-x-auto overscroll-x-contain touch-pan-x">
                <div className="min-w-[460px]">
                <div className="h-9 grid grid-cols-[1.4fr_1fr_0.6fr_0.6fr] bg-[#f5f5f7] px-3 items-center text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[#6e6e73] leading-none">
                  <span>Student</span><span>Hostel</span><span>Time</span><span className="text-center">Status</span>
                </div>
                <div className="divide-y divide-black/[0.04] max-h-[260px] overflow-auto">
                  {attendance.map(a=>(
                    <div key={a.studentId} className="min-h-[46px] py-1.5 grid grid-cols-[1.4fr_1fr_0.6fr_0.6fr] px-3 items-center text-[13px] leading-none gap-1">
                      <span className="font-medium truncate leading-tight">{a.name}<span className="text-[#6e6e73] font-normal"> • {a.studentId}</span></span>
                      <span className="text-[12px] text-[#6e6e73] truncate leading-tight">{a.hostel}</span>
                      <span className="text-[12px] font-mono tabular-nums leading-none">{a.time}</span>
                      <span className={`h-6 inline-flex items-center justify-center px-2 rounded-full text-[11px] font-semibold border leading-none justify-self-center whitespace-nowrap ${a.status==="Present" ? "bg-green-50 text-green-700 border-green-200" : a.status==="Late" ? "bg-amber-50 text-amber-700 border-amber-200" : a.status==="Absent" ? "bg-red-50 text-red-600 border-red-200" : "bg-zinc-50 text-zinc-600 border-zinc-200"}`}>{a.status}</span>
                    </div>
                  ))}
                </div>
                </div>
              </div>
              <div className="mt-3 h-[88px]" aria-hidden="true">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={attendanceWeek} margin={{top:4,bottom:0,left:0,right:0}}>
                    <XAxis dataKey="d" axisLine={false} tickLine={false} tick={{fontSize:11, fill:"#6e6e73"}}/>
                    <YAxis hide domain={[80,100]}/>
                    <Tooltip cursor={{fill:"#f5f5f7"}} contentStyle={{borderRadius:12, border:"1px solid #e8e8ed", fontSize:12}}/>
                    <Bar dataKey="p" radius={[6,6,0,0]} fill="#1d1d1f" barSize={22}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-1 text-[11px] text-[#6e6e73]">Last 7 days — low days need a check.</p>
            </div>

            {/* QR Card */}
            <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.04] p-4 flex flex-col items-center">
              <div className="text-[12px] font-semibold tracking-tight leading-none">Student QR</div>
              <div className="text-[11px] text-[#6e6e73] leading-none mt-1">New code often • Guard scans it</div>
              <motion.div animate={qrActive ? {scale:[1,1.05,1]} : {}} transition={qrActive? {repeat:Infinity, duration:0.8}: {}} className="mt-4 bg-white rounded-2xl p-3 shadow-sm border border-black/[0.06]">
                <div className="w-[160px] h-[160px] rounded-xl bg-white grid place-items-center relative overflow-hidden">
                  <QrPattern seed={7} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-lg bg-white border border-black/10 grid place-items-center shadow"><QrCode className="w-5 h-5"/></div>
                  </div>
                  {scanned && <div className="absolute inset-0 bg-green-600/95 grid place-items-center rounded-xl"><div className="text-white text-center px-2"><CheckCircle2 className="w-8 h-8 mx-auto"/><div className="text-[13px] font-semibold leading-tight mt-2 truncate max-w-[140px]">{scanned}</div><div className="text-[11px] opacity-90 leading-none mt-1">Present • College knows</div></div></div>}
                </div>
              </motion.div>
              <div className="mt-3 h-6 inline-flex items-center gap-2 text-[11px] leading-none whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0"/> <span className="font-medium leading-none">Gate: Uptown PG, Sector 9</span>
              </div>
              <div className="mt-3 w-full rounded-xl bg-white border border-black/[0.06] p-3">
                <div className="text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[#6e6e73] leading-none">How it works</div>
                <div className="text-[12px] leading-relaxed mt-2">Scan → row updates → <code className="bg-black text-white px-1.5 py-0.5 rounded-md text-[10px] font-mono">college list</code> → Warden + Admin log.</div>
              </div>
              <button onClick={()=>toast(" — New QR made")} className="btn-press mt-3 w-full h-10 sm:h-8 inline-flex items-center justify-center gap-2 rounded-full bg-white border border-black/10 text-[13px] sm:text-[12.5px] font-medium leading-none hover:bg-[#f5f5f7]"><RefreshCw className="w-3.5 h-3.5 shrink-0"/> New QR</button>
            </div>
          </div>
        </motion.section>

        <div className="space-y-3 sm:space-y-4 flex flex-col">
          <motion.section initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.25}} className="card p-5" aria-label="Occupancy">
            <h3 className="text-[13px] font-semibold leading-tight flex items-center gap-2"><Building2 className="w-4 h-4 shrink-0"/> Rooms Filled</h3>
            <p className="text-[12px] text-[#6e6e73] leading-snug mt-1">Many empty rooms hurt owners — red flags it.</p>
            <div className="mt-4 space-y-3">
              {occupancyData.map(h=>(
                <div key={h.full}>
                  <div className="flex items-center justify-between gap-2 text-[12px] leading-none"><span className="font-medium leading-none truncate">{h.full.split("—")[0].trim()}</span><span className="text-[#6e6e73] tabular-nums leading-none whitespace-nowrap">{h.occ}% • {h.vacant} vacant</span></div>
                  <div className="h-2 rounded-full bg-[#f5f5f7] mt-1.5 overflow-hidden" role="progressbar" aria-valuenow={h.occ} aria-valuemin={0} aria-valuemax={100} aria-label={`${h.full} occupancy ${h.occ}%`}>
                    <div className={`h-full rounded-full ${occupancyTone(h.occ)}`} style={{width:`${h.occ}%`}}/>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 h-9 rounded-xl bg-[#f5f5f7] border border-black/[0.04] px-3 flex items-center justify-between gap-2">
              <span className="text-[12px] font-medium leading-none">82% full</span>
              <span className="text-[11px] text-[#6e6e73] tabular-nums leading-none">246 / 300 beds</span>
            </div>
          </motion.section>

          <motion.section initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.3}} className="card p-5 flex-1" aria-label="Fees trend">
            <h3 className="text-[13px] font-semibold leading-tight flex items-center gap-2"><TrendingUp className="w-4 h-4 shrink-0"/> Fees Coming In</h3>
            <div className="h-[110px] mt-4" aria-hidden="true">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueTrend} margin={{top:4,bottom:0,left:0,right:0}}>
                  <Tooltip contentStyle={{borderRadius:12, fontSize:12, border:"1px solid #e8e8ed"}}/>
                  <Area type="monotone" dataKey="v" stroke="#0071e3" fill="#0071e3" fillOpacity={0.12} strokeWidth={2}/>
                  <XAxis dataKey="m" hide/><YAxis hide domain={[0,100]}/>
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-between gap-2 text-[12px] leading-none mt-3">
              <span className="font-semibold tabular-nums leading-none">₹2.14 Cr received</span>
              <span className="h-6 inline-flex items-center px-2.5 rounded-full bg-green-50 text-green-700 border border-green-200 text-[11px] font-semibold leading-none whitespace-nowrap">87% of target</span>
            </div>
          </motion.section>
        </div>
      </div>

      {/* Mess + Complaints + Public Reviews */}
      <div className="grid lg:grid-cols-3 gap-3 sm:gap-4">
        <motion.section initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.32}} className="card p-5 flex flex-col" aria-label="Mess">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[14px] font-semibold leading-tight flex items-center gap-2"><UtensilsCrossed className="w-4 h-4 shrink-0"/> Food</h3>
            <span className="h-6 inline-flex items-center px-2.5 rounded-full bg-[#f5f5f7] border border-black/[0.04] text-[11px] font-medium leading-none tabular-nums whitespace-nowrap">{optIn} eating today</span>
          </div>
          <p className="text-[11.5px] text-[#6e6e73] mt-1">Kitchen knows how much to cook</p>
          <div className="mt-4 grid grid-cols-7 gap-1.5 max-sm:overflow-x-auto max-sm:pb-1">
            {messMenu.map(m=>(
              <div key={m.day} className={`rounded-xl p-2 border text-center flex flex-col items-center justify-center min-h-[76px] min-w-[52px] ${m.day==="Tue" ? "bg-[#1d1d1f] text-white border-black" : "bg-[#f5f5f7] border-black/[0.04]"}`}>
                <div className={`text-[10.5px] font-bold tracking-widest leading-none ${m.day==="Tue"?"text-white/70":"text-[#6e6e73]"}`}>{m.day}</div>
                <div className="text-[10px] leading-tight mt-1.5 line-clamp-2 min-h-[24px] flex items-center">{m.dinner}</div>
                <div className="text-[11px] font-semibold tabular-nums leading-none mt-2">{m.rating}★</div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2">
            <button onClick={()=>{setOptIn(v=>v+1); toast("Counted! See you at dinner")}} className="btn-press flex-1 h-10 sm:h-8 inline-flex items-center justify-center rounded-full bg-[#0071e3] text-white text-[13px] sm:text-[12.5px] font-semibold leading-none hover:bg-[#0077ed] whitespace-nowrap">I will eat dinner</button>
            <button onClick={()=>toast("Thanks for rating!")} className="btn-press h-10 sm:h-8 inline-flex items-center justify-center px-4 rounded-full bg-[#f5f5f7] border border-black/[0.06] text-[13px] sm:text-[12.5px] font-medium leading-none hover:bg-[#e8e8ed] whitespace-nowrap">Give 4★</button>
          </div>
          <p className="text-[11px] text-[#6e6e73] leading-relaxed mt-3">Counting meals cuts food waste by 18%.</p>
        </motion.section>

        <motion.section initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.36}} className="card p-5 flex flex-col" aria-label="Complaints">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[14px] font-semibold leading-tight flex items-center gap-2"><AlertCircle className="w-4 h-4 shrink-0"/> Complaints</h3>
            <span className="h-6 inline-flex items-center px-2.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-[11px] font-semibold leading-none tabular-nums whitespace-nowrap">{grievanceList.filter(g=>g.status!=="Resolved").length} open</span>
          </div>
          <div className="mt-4 space-y-2.5 flex-1">
            {grievanceList.slice(0,3).map(g=>(
              <div key={g.id} className="rounded-xl border border-black/[0.06] p-3 flex gap-3">
                <div className={`w-1 rounded-full shrink-0 ${g.priority==="High"?"bg-red-500": g.priority==="Medium"?"bg-amber-500":"bg-zinc-300"}`} aria-hidden="true"/>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="h-5 inline-flex items-center px-1.5 rounded-md bg-[#f5f5f7] text-[11px] font-mono leading-none">{g.id}</span>
                    <span className="h-5 inline-flex items-center px-2 rounded-full border border-black/[0.06] bg-white text-[11px] leading-none whitespace-nowrap">{g.category}</span>
                    <span className="ml-auto text-[11px] text-[#6e6e73] tabular-nums leading-none whitespace-nowrap">{g.sla}</span>
                  </div>
                  <div className="text-[13px] font-medium leading-snug mt-2 truncate">{g.title}</div>
                  <div className="text-[11px] text-[#6e6e73] leading-none mt-1 truncate">{g.student} • {g.hostel}</div>
                  <div className="mt-2 h-6 flex items-center gap-2">
                    <span className={`h-6 inline-flex items-center px-2 rounded-full text-[11px] font-semibold border leading-none whitespace-nowrap ${g.status==="Resolved"?"bg-green-50 text-green-700 border-green-200": g.status==="In Progress"?"bg-amber-50 text-amber-700 border-amber-200":"bg-white"}`}>{g.status}</span>
                    {g.status!=="Resolved" && <button onClick={()=>resolveGrievance(g.id)} className="btn-press ml-auto h-6 inline-flex items-center text-[11px] font-semibold text-[#0071e3] leading-none hover:underline">Done →</button>}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Link href="/grievances" className="btn-press mt-3 h-8 inline-flex items-center justify-center gap-1 rounded-full bg-[#f5f5f7] border border-black/[0.06] text-[12.5px] font-medium leading-none text-[#0071e3] hover:bg-[#e8e8ed]">See all 7 complaints <ChevronRight className="w-4 h-4 shrink-0"/></Link>
        </motion.section>

        <motion.section initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.4}} className="card overflow-hidden flex flex-col" aria-label="Public reviews">
          <div className="p-5 pb-0">
            <h3 className="text-[14px] font-semibold leading-tight flex items-center gap-2"><Star className="w-4 h-4 text-[#ff9500] shrink-0"/> Hostel Reviews for Hostels</h3>
            <p className="text-[12px] text-[#6e6e73] leading-relaxed mt-1.5">Like Google reviews — only real students can write.</p>
          </div>
          <div className="px-5 pt-3 grid grid-cols-2 gap-2">
            {hostels.slice(0,2).map(h=>(
              <Link key={h.id} href={`/hostels/${h.slug}`} className="group rounded-xl overflow-hidden border border-black/[0.06] bg-[#f5f5f7] flex flex-col hover:shadow-md transition-shadow">
                <div className="overflow-hidden">
                  <HostelCover hostel={h} className="h-24 w-full group-hover:scale-105 transition-transform duration-300"/>
                </div>
                <div className="p-3 bg-white flex-1 flex flex-col justify-center min-h-[56px]">
                  <div className="text-[12.5px] font-semibold leading-tight">{h.name}</div>
                  <div className="text-[11px] text-[#6e6e73] tabular-nums leading-none mt-1">★ {h.rating} • {h.reviewCount} reviews</div>
                </div>
              </Link>
            ))}
          </div>
          <div className="px-5 py-5 mt-auto">
            <figure className="rounded-xl bg-[#f5f5f7] border border-black/[0.04] p-3">
              <blockquote className="text-[12px] font-medium leading-relaxed">“QR entry is smooth, warden is responsive…”</blockquote>
              <figcaption className="text-[11px] text-[#6e6e73] leading-none mt-1.5">Aarav S. • B.Tech 2nd Year • Verified • Uptown PG — Sector 9 ★5</figcaption>
            </figure>
            <Link href="/hostels/uptown-pg-sector-9" className="btn-press mt-3 w-full h-9 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1d1d1f] text-white text-[12.5px] font-semibold leading-none hover:bg-black">See hostel page <ArrowUpRight className="w-4 h-4 shrink-0"/></Link>
          </div>
        </motion.section>
      </div>

      {/* Revenue + LMS */}
      <div className="grid lg:grid-cols-3 gap-3 sm:gap-4">
        <motion.section initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.42}} className="lg:col-span-2 card overflow-hidden flex flex-col" aria-label="Fees">
          <div className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/[0.06]">
            <div className="min-w-0 flex flex-col justify-center">
              <h3 className="text-[14px] font-semibold leading-tight flex items-center gap-2"><Wallet className="w-4 h-4 shrink-0"/> Fees — Yearly Plan</h3>
              <p className="text-[12px] text-[#6e6e73] leading-snug mt-1">UPI / Bank / PG linkages • Matched by itself (no manual work)</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline-flex h-7 items-center px-2.5 rounded-full bg-green-50 text-green-700 border border-green-200 text-[11px] font-semibold leading-none whitespace-nowrap">92% matched</span>
              <button onClick={()=>toast("Report downloaded")} className="btn-press h-10 sm:h-8 inline-flex items-center justify-center gap-1.5 px-4 sm:px-3 rounded-full bg-[#f5f5f7] border border-black/[0.06] text-[13px] sm:text-[12px] font-medium leading-none hover:bg-[#e8e8ed] whitespace-nowrap"><Download className="w-3.5 h-3.5 shrink-0"/> Export</button>
            </div>
          </div>
          <div className="overflow-x-auto overscroll-x-contain flex-1 touch-pan-x">
            <table className="w-full min-w-[560px] text-left text-[12.5px]">
              <thead className="bg-[#f5f5f7] text-[10.5px] tracking-[0.08em] uppercase text-[#6e6e73]">
                <tr className="h-9"><th scope="col" className="px-4 font-semibold leading-none">Student</th><th scope="col" className="px-3 leading-none">Yearly Fee</th><th scope="col" className="px-3 leading-none">Paid By</th><th scope="col" className="px-3 leading-none">Status</th><th scope="col" className="px-3 leading-none text-right">Matched?</th></tr>
              </thead>
              <tbody className="divide-y divide-black/[0.04]">
                {payments.map(p=>(
                  <tr key={p.student} className="hover:bg-[#fbfbfd] transition-colors">
                    <td className="px-4 py-3"><div className="font-medium leading-tight">{p.student}</div><div className="text-[11px] text-[#6e6e73] leading-none mt-1 truncate">{p.plan.replace("Flexi", "Weekly trial")} • {p.hostel}</div></td>
                    <td className="px-3 py-3 font-mono tabular-nums leading-none whitespace-nowrap">₹{p.yearly.toLocaleString("en-IN")} <span className="text-[#6e6e73] text-[11px]">• ₹{p.paid.toLocaleString("en-IN")}</span></td>
                    <td className="px-3 py-3"><span className="h-6 inline-flex items-center px-2 rounded-full bg-white border border-black/[0.06] text-[11px] font-medium leading-none whitespace-nowrap">{p.mode.replace("PG Linkage", "Online link").replace("Bank Transfer", "Bank")}</span></td>
                    <td className="px-3 py-3"><span className={`h-6 inline-flex items-center px-2.5 rounded-full text-[11px] font-semibold border leading-none whitespace-nowrap ${p.status==="Paid"?"bg-green-50 text-green-700 border-green-200": p.status==="Overdue"?"bg-red-50 text-red-600 border-red-200" : p.status==="Flexi" ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-white text-[#1d1d1f] border-black/[0.06]"}`}>{p.status === "Flexi" ? "Weekly trial" : p.status === "Partial" ? "Half paid" : p.status === "Overdue" ? "Late" : p.status}</span></td>
                    <td className="px-3 py-3 text-[11px] leading-none text-right whitespace-nowrap"><span className={p.reconciled?"text-green-600":"text-amber-700"}>{p.reconciled?"● Yes":"○ To check"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="min-h-[36px] py-2 px-5 bg-[#f5f5f7] border-t border-black/[0.04] flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] leading-snug">
            <span className="text-[#6e6e73]">Weekly trial: 1 week → ₹400 / day after • Sharing & Single rooms</span>
            <span className="font-semibold whitespace-nowrap">Next due: Ishita — 5 days late</span>
          </div>
        </motion.section>

        <motion.section initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.45}} className="card p-5 flex flex-col" aria-label="College updates">
          <h3 className="text-[13px] font-semibold leading-tight flex items-center gap-2"><ShieldCheck className="w-4 h-4 shrink-0"/> College Updates</h3>
          <p className="text-[12px] text-[#6e6e73] leading-none mt-1.5">Sent to college on every scan</p>
          <div className="mt-4 rounded-xl bg-[#1d1d1f] text-[#f5f5f7] p-3 text-[12px] leading-5 overflow-auto max-h-[220px] flex-1 min-h-[160px]" aria-live="polite">
            {logs.map((l,i)=>(
              <div key={`${l.time}-${i}`} className="min-h-[24px] py-1 flex items-center gap-2 border-b border-white/10 last:border-0">
                <span className="text-white/50 shrink-0 tabular-nums leading-none text-[11px]">{l.time}</span>
                <span className="truncate leading-snug">{l.msg}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {[["UPI","42%"],["Bank","33%"],["Link","25%"]].map(([k,v])=>(
              <div key={k} className="rounded-xl bg-[#f5f5f7] border border-black/[0.04] p-2.5 flex flex-col items-center justify-center min-h-[54px]"><div className="text-[10.5px] tracking-[0.08em] uppercase text-[#6e6e73] font-semibold leading-none">{k}</div><div className="text-[12px] font-semibold tabular-nums leading-none mt-1.5">{v}</div></div>
            ))}
          </div>
          <button onClick={()=>toast("Connection is working")} className="btn-press mt-3 w-full h-10 sm:h-8 inline-flex items-center justify-center rounded-full border border-black/10 bg-white text-[13px] sm:text-[12.5px] font-medium leading-none hover:bg-[#f5f5f7]">Check Connection</button>
        </motion.section>
      </div>

      {/* Student teaser + PG Owner */}
      <div className="grid lg:grid-cols-2 gap-3 sm:gap-4">
        <motion.section initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.48}} className="card p-5" aria-label="Student app preview">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[14px] font-semibold leading-tight flex items-center gap-2"><GraduationCap className="w-4 h-4 shrink-0"/> Student Phone View</h3>
            <Link href="/student" className="btn-press h-7 inline-flex items-center gap-1 px-3 rounded-full bg-[#f5f5f7] border border-black/[0.06] text-[12px] font-semibold leading-none text-[#0071e3] hover:bg-[#e8e8ed] whitespace-nowrap">Open full <ChevronRight className="w-3.5 h-3.5 shrink-0"/></Link>
          </div>
          <div className="mt-4 flex gap-4">
            <div className="w-[150px] sm:w-[160px] shrink-0 rounded-[28px] border-[6px] border-black bg-black overflow-hidden shadow-lg" aria-hidden="true">
              <div className="bg-white p-3">
                <div className="flex items-center gap-2"><InitialsAvatar name="Aarav Sharma" className="w-8 h-8 text-[11px]"/><div className="min-w-0"><div className="text-[11px] font-semibold leading-none truncate">Aarav Sharma</div><div className="text-[10px] text-[#6e6e73] leading-none mt-1">B.Tech • 2nd Year</div></div></div>
                <div className="mt-3 rounded-xl bg-[#f5f5f7] border border-black/[0.04] p-2.5 text-center"><QrCode className="w-7 h-7 mx-auto"/><div className="text-[10px] font-semibold mt-1 tracking-widest uppercase leading-none">My QR • 30s</div></div>
                <div className="mt-2 grid grid-cols-3 gap-1 text-center text-[10px] tabular-nums leading-none"><span className="h-7 inline-flex items-center justify-center bg-green-50 text-green-700 rounded-lg font-semibold border border-green-200">P•24</span><span className="h-7 inline-flex items-center justify-center bg-amber-50 text-amber-700 rounded-lg border border-amber-200">L•2</span><span className="h-7 inline-flex items-center justify-center bg-red-50 text-red-600 rounded-lg border border-red-200">A•1</span></div>
              </div>
            </div>
            <div className="flex-1 min-w-0 space-y-2">
              {students.slice(0,3).map(s=>(
                <div key={s.id} className="min-h-[52px] py-2 flex items-center gap-3 rounded-xl border border-black/[0.06] px-3 bg-[#fbfbfd]">
                  <span className="w-8 h-8 rounded-full bg-[#1d1d1f] text-white grid place-items-center text-[11px] font-semibold leading-none shrink-0">{s.avatar}</span>
                  <div className="min-w-0"><div className="text-[12.5px] font-medium leading-tight truncate">{s.name}</div><div className="text-[11px] text-[#6e6e73] leading-none mt-1 truncate">{s.course} • {s.room}</div></div>
                  <span className="ml-auto h-6 inline-flex items-center px-2 rounded-full bg-green-50 text-green-700 border border-green-200 text-[11px] font-semibold leading-none shrink-0 whitespace-nowrap">Present</span>
                </div>
              ))}
              <p className="rounded-xl bg-[#f5f5f7] border border-black/[0.04] p-3 text-[11px] leading-relaxed text-[#6e6e73]">How: Open app → Show QR at gate → marked present → Parents and college see it.</p>
            </div>
          </div>
        </motion.section>

        <motion.section initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.52}} className="rounded-2xl bg-[#1d1d1f] text-white p-5 flex flex-col border border-black" aria-label="PG owner value">
          <h3 className="text-[14px] font-semibold leading-tight">For PG Owners — </h3>
          <div className="grid grid-cols-2 gap-3 mt-4 flex-1">
            {[
              {t:"Maintenance", d:"Complaints fixed fast (about 5 hrs)", v:"12 open → 4 today"},
              {t:"Oversupply", d:"Hostel Reviews drives leads", v:"142 views → 24 enquiries"},
              {t:"Food", d:"Food count cuts waste 18%", v:"172 opt-ins • 4.3★ avg"},
              {t:"Marketing & Sales", d:"College trust badge", v:"+34% occupancy lead"},
            ].map(b=>(
              <div key={b.t} className="rounded-xl bg-white/[0.08] p-3 border border-white/10 flex flex-col justify-center min-h-[78px]">
                <div className="text-[10.5px] tracking-[0.08em] uppercase text-white/60 font-semibold leading-none">{b.t}</div>
                <div className="text-[12px] font-semibold tabular-nums leading-none mt-2">{b.v}</div>
                <div className="text-[11px] text-white/70 leading-snug mt-1">{b.d}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 min-h-[62px] py-2 rounded-xl bg-white text-[#1d1d1f] px-4 flex items-center justify-between gap-3">
            <div className="min-w-0"><div className="text-[12px] font-semibold leading-tight">Join as a Partner PG</div><div className="text-[11px] text-[#6e6e73] leading-none mt-1">QR gate + college trust + review page</div></div>
            <button onClick={()=>toast("Thanks! We will call you.")} className="btn-press h-10 sm:h-8 inline-flex items-center px-5 sm:px-4 rounded-full bg-[#0071e3] text-white text-[13px] sm:text-[12px] font-semibold leading-none hover:bg-[#0077ed] shrink-0 whitespace-nowrap">Join</button>
          </div>
        </motion.section>
      </div>

      <div className="rounded-2xl border border-dashed border-black/15 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white/60">
        <p className="text-[12.5px] text-[#6e6e73] leading-relaxed text-center sm:text-left">Try this: Start with <strong className="text-[#1d1d1f] font-semibold">Try a Scan</strong> → see college update → open Hostel Reviews → close with Fees.</p>
        <div className="grid grid-cols-2 sm:flex sm:items-center justify-center gap-2 shrink-0 w-full sm:w-auto">
          <Link href="/attendance" className="btn-press h-10 sm:h-8 inline-flex items-center justify-center px-4 rounded-full bg-[#1d1d1f] text-white text-[13px] sm:text-[12.5px] font-semibold leading-none hover:bg-black whitespace-nowrap">Attendance</Link>
          <Link href="/revenue" className="btn-press h-10 sm:h-8 inline-flex items-center justify-center px-4 rounded-full bg-white border border-black/10 text-[13px] sm:text-[12.5px] font-medium leading-none hover:bg-[#f5f5f7] whitespace-nowrap">Fees</Link>
        </div>
      </div>
    </div>
  )
}

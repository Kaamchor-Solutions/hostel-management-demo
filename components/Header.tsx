"use client"
import { useRole, Role } from "./RoleContext"
import { Search, Bell, ChevronDown, HelpCircle } from "lucide-react"
import { useState } from "react"
import { InitialsAvatar } from "./Visuals"

const roles: Role[] = ["College Admin", "Warden", "PG Owner", "Student"]

export function Header(){
  const {role,setRole}=useRole()
  const [open,setOpen]=useState(false)
  return (
    <header className="sticky top-0 z-40 glass">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Left: logo + roles */}
        <div className="flex items-center gap-4 lg:gap-6 min-w-0">
          <div className="flex items-center gap-2.5 h-8 shrink-0">
            <div className="w-8 h-8 rounded-[10px] bg-[#1d1d1f] flex items-center justify-center text-white font-semibold text-[13px] tracking-tight shrink-0" aria-hidden="true">◧</div>
            <div className="flex flex-col justify-center leading-none">
              <div className="text-[15px] font-semibold tracking-tight leading-none">HostelOS</div>
              <div className="text-[10.5px] text-[#6e6e73] font-medium leading-none mt-[3px] tracking-wide">FOR COLLEGES & HOSTELS</div>
            </div>
          </div>
          <nav aria-label="Role switcher" className="hidden lg:flex items-center gap-1 bg-[#f5f5f7] rounded-full p-1 h-8 border border-black/[0.04]">
            {roles.map(r=>(
              <button
                key={r}
                onClick={()=>setRole(r)}
                aria-pressed={role===r}
                className={`btn-press h-6 inline-flex items-center px-3 rounded-full text-[12px] font-medium leading-none transition-all whitespace-nowrap ${role===r ? "bg-white shadow-sm text-[#1d1d1f] border border-black/[0.06]" : "text-[#6e6e73] hover:text-[#1d1d1f]"}`}
              >{r}</button>
            ))}
          </nav>
          <div className="lg:hidden relative">
            <button
              onClick={()=>setOpen(!open)}
              aria-expanded={open}
              aria-label={`Switch role, currently ${role}`}
              className="btn-press h-9 inline-flex items-center gap-1.5 px-3.5 rounded-full bg-[#f5f5f7] border border-black/[0.04] text-[12.5px] font-medium leading-none whitespace-nowrap max-w-[38vw]"
            >
              <span className="truncate">{role}</span> <ChevronDown className="w-3.5 h-3.5 shrink-0"/>
            </button>
            {open && (
              <>
                <div className="fixed inset-0 z-40" onClick={()=>setOpen(false)} />
                <div className="absolute top-10 left-0 bg-white rounded-2xl shadow-xl border border-black/[0.06] p-1.5 w-52 z-50">
                  <div className="px-3 py-2 text-[10.5px] font-semibold tracking-widest uppercase text-[#6e6e73]">See as</div>
                  {roles.map(r=> (
                    <button
                      key={r}
                      onClick={()=>{setRole(r); setOpen(false)}}
                      aria-pressed={role===r}
                      className={`w-full text-left px-3 h-9 inline-flex items-center rounded-xl text-[13px] leading-none ${role===r ? "bg-[#f5f5f7] font-semibold" : "hover:bg-[#fbfbfd]"}`}
                    >
                      {r}
                      {role===r && <span className="ml-auto text-[#0071e3]">●</span>}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right: touch-friendly on mobile, compact on desktop */}
        <div className="flex items-center gap-1.5 sm:gap-2 h-9 sm:h-8 shrink-0">
          <button
            onClick={()=> window.openHostelGuide?.()}
            aria-label="Open guide"
            className="btn-press inline-flex h-9 w-9 sm:w-auto sm:h-8 items-center justify-center sm:gap-1.5 sm:px-3 rounded-full bg-white border border-black/10 text-[12.5px] font-medium leading-none hover:bg-[#f5f5f7] whitespace-nowrap"
          >
            <HelpCircle className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0"/><span className="hidden sm:inline">Guide</span>
          </button>
          <div className="hidden xl:inline-flex h-8 items-center gap-2 bg-[#f5f5f7] border border-black/[0.04] rounded-full px-3 text-[12.5px] text-[#6e6e73] leading-none whitespace-nowrap">
            <Search className="w-3.5 h-3.5 shrink-0"/> <span className="leading-none">Search students, hostels</span> <kbd className="ml-1 bg-white px-1.5 py-0.5 rounded-md text-[10px] border border-black/[0.06] font-sans leading-none">⌘K</kbd>
          </div>
          <span className="hidden md:inline-flex h-7 items-center gap-1.5 bg-[#0071e3]/10 text-[#0071e3] px-3 rounded-full text-[11px] font-semibold leading-none border border-[#0071e3]/15 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-[#0071e3] animate-pulse shrink-0"/> College Connected
          </span>
          <button aria-label="Notifications, 3 unread" className="btn-press w-9 h-9 sm:w-8 sm:h-8 rounded-full bg-[#f5f5f7] border border-black/[0.04] flex items-center justify-center relative shrink-0 hover:bg-[#e8e8ed]">
            <Bell className="w-4 h-4 text-[#1d1d1f]"/><span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"/>
          </button>
          <InitialsAvatar name="Demo Admin" label="Signed in as demo admin" className="w-9 h-9 sm:w-8 sm:h-8 text-[11px]"/>
        </div>
      </div>
      {/* Demo ribbon — plain words */}
      <div className="border-t border-black/[0.04] bg-[#1d1d1f] text-white/90">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 h-6 sm:h-7 flex items-center justify-between gap-3 text-[10px] sm:text-[11px]">
          <span className="truncate">
            <a href="https://bekaamchor.com/?utm_source=demo&utm_medium=app&utm_campaign=hostel-management-demo" target="_blank" rel="noopener" className="hover:text-white underline-offset-2 hover:underline">
              <span className="font-semibold text-white">Demo with invented data.</span> <span className="text-white/70">Built by Kaamchor.</span>
            </a>
          </span>
          <a href="https://github.com/Kaamchor-Solutions/demos" target="_blank" rel="noopener" className="text-white/70 hover:text-white underline-offset-2 hover:underline whitespace-nowrap">More demos</a>
        </div>
      </div>
    </header>
  )
}

"use client"
import { messMenu } from "@/data"
import { useState } from "react"
import { UtensilsCrossed } from "lucide-react"
import { PageHeader, Card } from "@/components/ui"

export default function MessPage(){
  const [optIns,setOptIns]=useState<Record<string,boolean>>({})
  return <div className="space-y-4">
    <PageHeader
      title="Food"
      subtitle="Weekly menu, meal count and ratings. The kitchen knows how much to cook."
      icon={<UtensilsCrossed className="w-4 h-4" />}
    />
    <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-7 gap-3">
      {messMenu.map(m=>(
        <Card key={m.day} className="p-4 text-center flex flex-col">
          <div className="text-[10.5px] tracking-[0.08em] uppercase font-bold text-[#6e6e73] leading-none">{m.day}</div>
          <div className="mt-3 space-y-1.5 text-[12px] flex-1">
            <div className="leading-snug"><span className="text-[#6e6e73] font-medium">B · </span>{m.breakfast}</div>
            <div className="leading-snug"><span className="text-[#6e6e73] font-medium">L · </span>{m.lunch}</div>
            <div className="leading-snug"><span className="text-[#6e6e73] font-medium">D · </span>{m.dinner}</div>
          </div>
          <div className="mt-3 h-6 inline-flex items-center justify-center text-[12px] font-semibold tabular-nums leading-none">★ {m.rating} • {m.optIn}</div>
          <button
            onClick={()=> setOptIns(p=>({...p,[m.day]:!p[m.day]}))}
            aria-pressed={!!optIns[m.day]}
            className={`btn-press mt-2 w-full h-10 sm:h-8 inline-flex items-center justify-center rounded-full text-[12.5px] sm:text-[12px] font-semibold leading-none border whitespace-nowrap ${optIns[m.day] ? "bg-[#1d1d1f] text-white border-black hover:bg-black" : "bg-[#f5f5f7] border-black/[0.06] hover:bg-[#e8e8ed]"}`}
          >{optIns[m.day]?"Eating ✓":"Eat"}</button>
        </Card>
      ))}
    </div>
    <div className="min-h-[36px] py-2 rounded-2xl bg-[#f5f5f7] border border-black/[0.04] px-4 flex items-center text-[12px] text-[#6e6e73] leading-snug">Tomorrow&apos;s count goes to the kitchen at 6 PM • Rating 4.3 • 18% less waste.</div>
  </div>
}

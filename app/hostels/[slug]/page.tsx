import { hostels, reviews } from "@/data"
import { Star, ShieldCheck, MapPin, ArrowLeft, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Card, Pill } from "@/components/ui"
import { HostelCover } from "@/components/Visuals"

export const dynamicParams = false

export function generateStaticParams() {
  return hostels.map((h) => ({ slug: h.slug }))
}

export default async function HostelPage({params}:{params: Promise<{slug:string}>}){
  const {slug}=await params
  const hostel = hostels.find(h=>h.slug===slug)
  if(!hostel) return notFound()
  const hostelReviews = reviews.filter(r=> r.hostelId===hostel.id)
  const occPct = Math.round(hostel.occupancy/hostel.capacity*100)
  return <div className="space-y-4">
    <Link href="/" className="btn-press h-10 sm:h-8 inline-flex items-center gap-1.5 px-4 sm:px-3 rounded-full bg-white border border-black/10 text-[13px] sm:text-[12.5px] font-medium leading-none hover:bg-[#f5f5f7] w-fit"><ArrowLeft className="w-3.5 h-3.5"/> Back to dashboard</Link>
    <Card className="overflow-hidden">
      <div className="grid md:grid-cols-[1.3fr_1fr]">
        <div className="relative bg-[#f5f5f7] min-h-[220px] sm:min-h-[280px]">
          <HostelCover hostel={hostel} large className="absolute inset-0 h-full w-full"/>
          <div className="absolute top-4 left-4"><Pill tone="blue"><span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5"/>{hostel.type==="institution" ? "College Hostel" : "Partner PG • Checked"}</span></Pill></div>
        </div>
        <div className="p-5 sm:p-6 flex flex-col">
          <p className="text-[11px] text-[#6e6e73] leading-none flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 shrink-0"/>{hostel.address}</p>
          <h1 className="text-[22px] sm:text-[24px] font-semibold tracking-tight leading-tight mt-2">{hostel.name}</h1>
          <div className="flex flex-wrap items-center gap-2 mt-3">
            <span className="h-8 inline-flex items-center gap-1.5 px-3 rounded-full bg-[#1d1d1f] text-white text-[13px] font-semibold tabular-nums leading-none"><Star className="w-4 h-4 fill-white shrink-0"/> {hostel.rating} • {hostel.reviewCount} reviews</span>
            <span className="text-[12px] text-[#6e6e73] tabular-nums">Clean {(hostel.rating+0.2).toFixed(1)} • Food {(hostel.rating-0.3).toFixed(1)} • Safety {(hostel.rating+0.1).toFixed(1)}</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {hostel.amenities.map(a=> <span key={a} className="h-7 inline-flex items-center px-3 rounded-full bg-[#f5f5f7] border border-black/[0.04] text-[12px] font-medium leading-none whitespace-nowrap">{a}</span>)}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-[#f5f5f7] border border-black/[0.04] p-3.5"><div className="text-[10.5px] tracking-[0.08em] uppercase font-semibold text-[#6e6e73] leading-none">Occupancy</div><div className="text-[14px] font-semibold tabular-nums mt-2 leading-none">{hostel.occupancy} / {hostel.capacity} • {occPct}%</div><div className="mt-2.5 h-1.5 rounded-full bg-white overflow-hidden"><div className={`h-full rounded-full ${occPct<65?"bg-red-500":occPct<85?"bg-amber-500":"bg-[#1d1d1f]"}`} style={{width:`${occPct}%`}}/></div></div>
            <div className="rounded-xl bg-[#f5f5f7] border border-black/[0.04] p-3.5"><div className="text-[10.5px] tracking-[0.08em] uppercase font-semibold text-[#6e6e73] leading-none">Yearly Fee</div><div className="text-[13px] font-semibold tabular-nums leading-snug mt-2">Sharing ₹{hostel.priceSharing.toLocaleString("en-IN")}</div><div className="text-[13px] font-semibold tabular-nums leading-snug">Single ₹{hostel.priceSingle.toLocaleString("en-IN")}</div></div>
          </div>
          <div className="mt-4 grid sm:grid-cols-[1fr_auto] gap-2">
            <button className="btn-press w-full h-11 sm:h-9 inline-flex items-center justify-center rounded-full bg-[#0071e3] text-white text-[13px] font-semibold leading-none hover:bg-[#0077ed] whitespace-nowrap">Visit This PG</button>
            <button className="btn-press w-full sm:w-auto h-11 sm:h-9 inline-flex items-center justify-center px-5 rounded-full bg-white border border-black/10 text-[13px] font-medium leading-none hover:bg-[#f5f5f7] whitespace-nowrap">Contact</button>
          </div>
          <p className="text-[11px] text-[#6e6e73] leading-snug mt-3">Flexi: 1 week trial then ₹400/day • Verified student reviews only.</p>
        </div>
      </div>
    </Card>

    <div className="grid lg:grid-cols-[1.6fr_0.9fr] gap-4 items-start">
      <Card className="p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[14px] font-semibold leading-tight">Student Reviews</h2>
          <Pill tone="neutral">{hostelReviews.length || "No"} shown</Pill>
        </div>
        <div className="mt-4 space-y-3">
          {hostelReviews.length ? hostelReviews.map(r=>(
            <article key={r.id} className="rounded-xl border border-black/[0.06] p-4">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-medium text-[13px] leading-none">{r.author}</span>
                {r.verified && <span className="h-5 inline-flex items-center gap-1 px-2 rounded-full bg-green-50 text-green-700 border border-green-200 text-[10px] font-bold leading-none whitespace-nowrap"><CheckCircle2 className="w-3 h-3"/> Verified Student</span>}
                <span className="ml-auto text-[12px] tabular-nums text-[#ff9500] leading-none" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}<span className="text-black/15">{"★".repeat(5-r.rating)}</span></span>
              </div>
              <div className="text-[11px] text-[#6e6e73] leading-none mt-1.5">{r.course} • {r.date}</div>
              <p className="text-[13px] leading-relaxed mt-2.5">{r.text}</p>
            </article>
          )) : <div className="rounded-xl bg-[#f5f5f7] border border-black/[0.04] p-8 text-center text-[13px] text-[#6e6e73]">No reviews yet for this hostel. Be the first to review.</div>}
        </div>
        <div className="mt-4 rounded-xl bg-[#f5f5f7] border border-black/[0.04] p-4">
          <div className="text-[12.5px] font-semibold">Write a review (dummy)</div>
          <div className="mt-2 flex gap-1.5" role="radiogroup" aria-label="Rate this hostel">
            {[1,2,3,4,5].map(n=> <span key={n} className="w-8 h-8 rounded-full grid place-items-center border border-black/10 bg-white text-[14px] text-black/30">★</span>)}
          </div>
          <p className="text-[11px] text-[#6e6e73] mt-2">Only students who live here can write — so colleges can trust it.</p>
        </div>
      </Card>
      <Card className="p-5">
        <h3 className="text-[13px] font-semibold leading-tight">Why this fixes oversupply</h3>
        <p className="mt-2 text-[12px] leading-relaxed text-[#6e6e73]">Partner PGs get a university-trusted public page. Students discover by rating, not brokers. Leads tracked: Views → Enquiries → Visits → Booked.</p>
        <div className="mt-4 rounded-xl bg-[#f5f5f7] border border-black/[0.04] p-4">
          <div className="text-[10.5px] tracking-[0.08em] uppercase font-semibold text-[#6e6e73] leading-none">This PG — last 30 days</div>
          <div className="grid grid-cols-3 gap-2 mt-3 text-center tabular-nums">
            <div><div className="text-[18px] font-semibold leading-none">1,240</div><div className="text-[11px] text-[#6e6e73] leading-none mt-1.5">Views</div></div>
            <div className="border-x border-black/[0.06]"><div className="text-[18px] font-semibold leading-none">24</div><div className="text-[11px] text-[#6e6e73] leading-none mt-1.5">Enquiries</div></div>
            <div><div className="text-[18px] font-semibold leading-none">8</div><div className="text-[11px] text-[#6e6e73] leading-none mt-1.5">Booked</div></div>
          </div>
        </div>
        <div className="mt-3 rounded-xl border border-dashed border-black/15 p-3.5 text-[12px] leading-relaxed text-[#424245]">QR attendance at gate is mandatory for Partner PGs — ensures data integrity for institution monitoring.</div>
      </Card>
    </div>

    <div className="rounded-2xl bg-[#f5f5f7] border border-black/[0.04] px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-2 justify-between">
      <span className="text-[12px] text-[#6e6e73]">Explore other hostels:</span>
      <div className="flex flex-wrap gap-2">
        {hostels.filter(h=>h.slug!==slug).slice(0,3).map(h=> <Link key={h.id} href={`/hostels/${h.slug}`} className="btn-press h-7 inline-flex items-center px-3 rounded-full bg-white border border-black/[0.06] text-[12px] font-medium hover:bg-[#e8e8ed] whitespace-nowrap">★ {h.rating} · {h.name.split("—")[0].trim()}</Link>)}
      </div>
    </div>
  </div>
}

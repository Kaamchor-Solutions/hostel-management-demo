"use client"

/**
 * Deterministic faux-QR pattern.
 * Previously used Math.random() in render → hydration mismatch + flicker on every re-render.
 * This version is seeded, stable across server/client, and looks like a QR for pitch demos.
 */
export function QrPattern({ seed = 7, cells = 49 }: { seed?: number; cells?: number }) {
  const pattern = Array.from({ length: cells }, (_, i) => {
    // mulberry-ish deterministic hash
    const x = Math.sin(seed * 127.1 + i * 311.7) * 43758.5453
    const frac = x - Math.floor(x)
    return frac > 0.45
  })
  const corners = new Set([0, 6, 42, 48])
  return (
    <div className="absolute inset-3 grid grid-cols-7 gap-[3px]" aria-hidden="true">
      {pattern.map((filled, i) => (
        <div
          key={i}
          className={`rounded-[1px] ${filled || corners.has(i) ? "bg-[#1d1d1f]" : "bg-white"}`}
        />
      ))}
    </div>
  )
}

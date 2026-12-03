"use client"
import * as React from "react"
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { cn } from "@/lib/utils"

export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
  /** Short mark shown in the avatar when there is no image, e.g. initials. */
  initials?: string
  avatarUrl?: string
  /** Company or product name, shown as a wordmark. */
  company?: string
}

export interface TestimonialCoverflowProps {
  items: Testimonial[]
  title?: string
  /** Index shown first. */
  defaultIndex?: number
  onChange?: (index: number) => void
  className?: string
}

const ACCENT = "#7fa27f"
const GRADIENT = `linear-gradient(125deg,var(--primary),${ACCENT})`

function Card({ item, i, pos, w, reduce, active }: { item: Testimonial; i: number; pos: MotionValue<number>; w: number; reduce: boolean; active: boolean }) {
  const d = useTransform(pos, (p) => i - p)
  const x = useTransform(d, (v) =>
    reduce
      ? v * (w + 20)
      : Math.sign(v) * Math.min(Math.abs(v), 1) * w * 0.88 + Math.max(0, Math.abs(v) - 1) * w * 0.45 * Math.sign(v)
  )
  const rotateY = useTransform(d, (v) => (reduce ? 0 : Math.max(-1.2, Math.min(1.2, v)) * -28))
  const scale = useTransform(d, (v) => (reduce ? 1 : 1 - Math.min(Math.abs(v), 2) * 0.14))
  const z = useTransform(d, (v) => (reduce ? 0 : -Math.min(Math.abs(v), 2) * 110))
  const opacity = useTransform(d, (v) => (Math.abs(v) > 1.85 ? 0 : 1))
  const zi = useTransform(d, (v) => 100 - Math.round(Math.abs(v) * 20))
  const dimOpacity = useTransform(d, (v) => (reduce ? 0 : Math.min(0.42, Math.abs(v) * 0.28)))

  return (
    <motion.li
      aria-hidden={!active}
      aria-roledescription="slide"
      aria-label={`${i + 1}`}
      className="absolute left-1/2 top-0 list-none"
      style={{ width: w, marginLeft: -w / 2, x, rotateY, scale, z, opacity, zIndex: zi }}
    >
      <figure
        className={cn(
          "relative flex min-h-[15.5rem] flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-colors duration-300",
          active
            ? "border-sage-700 bg-white shadow-[0_24px_50px_-20px_rgba(61,84,61,0.35)]"
            : "border-stone-300/80 bg-[#f6f1eb] shadow-md"
        )}
      >
        {/* Solid tint overlay on non-active side cards (no card transparency) */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 rounded-2xl bg-stone-900"
          style={{ opacity: dimOpacity }}
        />

        <div className="relative z-10">
          <Quote className="size-7 text-sage-700" aria-hidden />
          <blockquote className="mt-3 text-sm sm:text-base leading-relaxed text-stone-700 italic">
            "{item.quote}"
          </blockquote>
        </div>

        <figcaption className="relative z-10 mt-5 flex items-center gap-3 pt-4 border-t border-stone-200/80">
          <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-full text-sm font-semibold text-white border border-spa-200">
            {item.avatarUrl ? (
              <img src={item.avatarUrl} alt={item.name} className="size-full object-cover" />
            ) : (
              <span className="grid size-full place-items-center" style={{ background: GRADIENT }}>
                {item.initials ?? item.name.slice(0, 2)}
              </span>
            )}
          </span>
          <span className="min-w-0 text-sm">
            <span className="block font-serif font-medium text-stone-900 truncate">{item.name}</span>
          </span>
          {item.company && (
            <span className="ml-auto shrink-0 text-[10px] uppercase tracking-wider font-semibold text-stone-500">
              {item.company}
            </span>
          )}
        </figcaption>
      </figure>
    </motion.li>
  )
}

export function TestimonialCoverflow({ items, title = "What guests say", defaultIndex = 0, onChange, className }: TestimonialCoverflowProps) {
  const reduce = !!useReducedMotion()
  const wrap = React.useRef<HTMLDivElement>(null)
  const [w, setW] = React.useState(350)
  const [index, setIndex] = React.useState(defaultIndex)
  const pos = useMotionValue(defaultIndex)
  const [grabbing, setGrabbing] = React.useState(false)
  const down = React.useRef<{ x: number; p: number; t: number; v: number } | null>(null)

  React.useEffect(() => {
    const el = wrap.current
    if (!el) return
    const updateWidth = () => setW(Math.min(370, Math.max(250, el.offsetWidth - 48)))
    const ro = new ResizeObserver(updateWidth)
    ro.observe(el)
    updateWidth()
    return () => ro.disconnect()
  }, [])

  const goTo = React.useCallback(
    (n: number, velocity = 0) => {
      const t = Math.max(0, Math.min(items.length - 1, n))
      setIndex(t)
      onChange?.(t)
      animate(pos, t, reduce ? { duration: 0.2 } : { type: "spring", stiffness: 150, damping: 19, velocity })
    },
    [items.length, onChange, pos, reduce]
  )

  const onDown = (e: React.PointerEvent) => {
    if (reduce) return
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    pos.stop()
    down.current = { x: e.clientX, p: pos.get(), t: performance.now(), v: 0 }
    setGrabbing(true)
  }

  const onMove = (e: React.PointerEvent) => {
    const d = down.current
    if (!d) return
    const next = d.p - (e.clientX - d.x) / (w * 0.85)
    const now = performance.now()
    d.v = (((d.p - next) - (d.p - pos.get())) / Math.max(1, now - d.t)) * 1000
    d.t = now
    pos.set(Math.max(-0.35, Math.min(items.length - 0.65, next)))
  }

  const onUp = () => {
    const d = down.current
    down.current = null
    setGrabbing(false)
    if (!d) return
    const fling = -d.v * 0.1
    goTo(Math.round(pos.get() + fling), -d.v)
  }

  const key = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      goTo(index + 1)
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      goTo(index - 1)
    } else if (e.key === "Home") {
      e.preventDefault()
      goTo(0)
    } else if (e.key === "End") {
      e.preventDefault()
      goTo(items.length - 1)
    }
  }

  const progress = useTransform(pos, [0, Math.max(1, items.length - 1)], ["0%", "100%"])
  const glow = useMotionTemplate`radial-gradient(60% 60% at ${useTransform(pos, [0, Math.max(1, items.length - 1)], ["20%", "80%"])} 40%, color-mix(in oklab, var(--primary) 12%, transparent), transparent)`

  return (
    <section
      aria-roledescription="carousel"
      aria-label={title}
      className={cn(
        "relative w-full max-w-5xl mx-auto overflow-hidden rounded-2xl border border-sage-700/25 bg-spa-50/90 p-6 sm:p-8 text-foreground shadow-sm",
        className
      )}
    >
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: glow }} />
      <div className="relative flex items-center justify-between gap-4">
        <div>
          <span className="text-[11px] uppercase tracking-widest text-sage-700 font-semibold block">
            Swipe or Drag Reviews
          </span>
          <h2 className="font-serif text-xl sm:text-2xl font-normal tracking-tight text-stone-900">{title}</h2>
        </div>
        <div className="flex gap-2">
          {[-1, 1].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => goTo(index + n)}
              disabled={index + n < 0 || index + n > items.length - 1}
              aria-label={n < 0 ? "Previous testimonial" : "Next testimonial"}
              className="grid size-10 place-items-center rounded-lg border border-sage-700/35 bg-white text-stone-700 outline-none transition-all duration-300 hover:-translate-y-0.5 hover:bg-sage-700 hover:text-white hover:border-sage-700 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-35 disabled:pointer-events-none"
            >
              {n < 0 ? <ChevronLeft className="size-4" aria-hidden /> : <ChevronRight className="size-4" aria-hidden />}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={wrap}
        tabIndex={0}
        role="group"
        aria-label="Use the left and right arrow keys, or drag"
        onKeyDown={key}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className={cn(
          "relative mt-6 h-[17.5rem] touch-pan-y select-none rounded-2xl outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          grabbing ? "cursor-grabbing" : "cursor-grab"
        )}
        style={{ perspective: 1100 }}
      >
        <ul className="relative h-full" aria-live="polite">
          {items.map((it, i) => (
            <Card key={it.id} item={it} i={i} pos={pos} w={w} reduce={reduce} active={i === index} />
          ))}
        </ul>
      </div>

      <div className="relative mt-4 flex items-center gap-4">
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-stone-200">
          <motion.div className="h-full rounded-full" style={{ width: progress, background: GRADIENT }} />
        </div>
        <div className="flex">
          {items.map((it, i) => (
            <button
              key={it.id}
              type="button"
              aria-label={`Show testimonial ${i + 1} of ${items.length}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
              className="grid size-6 min-h-6 place-items-center outline-none focus-visible:outline-2 focus-visible:outline-ring sm:size-7"
            >
              <motion.span
                className="block rounded-full"
                animate={{ width: i === index ? 18 : 6, background: i === index ? "var(--primary)" : "var(--border)" }}
                style={{ height: 6 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

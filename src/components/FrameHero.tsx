import { useEffect, useRef, type PointerEvent } from 'react'
import { animate, useMotionValue, useMotionValueEvent } from 'motion/react'

// Frames live in public/assets/frames as frame-001.jpg, frame-002.jpg, ...
const FRAME_COUNT = 240 // set this to the number of frames you have
const LEFT_FRAME = 60
const CENTRE_FRAME = 120
const RIGHT_FRAME = 240

const clampFrame = (frame: number) => Math.min(FRAME_COUNT, Math.max(1, Math.round(frame)))
const frameUrl = (frame: number) =>
  `/assets/frames/frame-${String(frame).padStart(3, '0')}.jpg`

// Only the frames the mouse can reach are loaded
const FIRST = clampFrame(LEFT_FRAME)
const LAST = clampFrame(RIGHT_FRAME)
const FRAME_NUMBERS = Array.from({ length: LAST - FIRST + 1 }, (_, i) => FIRST + i)

// Same curve as GSAP's "power2.out"
const easeOut = (t: number) => 1 - (1 - t) ** 3

export default function FrameHero({ className = '' }: { className?: string }) {
  const frame = useMotionValue(CENTRE_FRAME)
  const images = useRef(new Map<number, HTMLImageElement>())
  const visible = useRef(clampFrame(CENTRE_FRAME))
  const returnTimer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(returnTimer.current), [])

  // Every frame stays on the page; we only change which one is visible.
  // The browser keeps them all decoded, so switching never has to load anything.
  useMotionValueEvent(frame, 'change', (value) => {
    const next = Math.min(LAST, Math.max(FIRST, clampFrame(value)))
    if (next === visible.current) return
    const nextImg = images.current.get(next)
    if (nextImg) nextImg.style.opacity = '1'
    const prevImg = images.current.get(visible.current)
    if (prevImg) prevImg.style.opacity = '0'
    visible.current = next
  })

  const moveToPointer = (event: PointerEvent<HTMLDivElement>) => {
    window.clearTimeout(returnTimer.current)
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width))
    const target =
      x <= 0.5
        ? LEFT_FRAME + (CENTRE_FRAME - LEFT_FRAME) * (x / 0.5)
        : CENTRE_FRAME + (RIGHT_FRAME - CENTRE_FRAME) * ((x - 0.5) / 0.5)

    animate(frame, target, { duration: 0.38, ease: easeOut })
  }

  const returnToCentre = (event: PointerEvent<HTMLDivElement>) => {
    window.clearTimeout(returnTimer.current)
    // A finger "leaves" as soon as it lifts, so hold the pose briefly on touch
    const wait = event.pointerType === 'touch' ? 1200 : 0
    returnTimer.current = window.setTimeout(() => {
      animate(frame, CENTRE_FRAME, { duration: 0.45, ease: easeOut })
    }, wait)
  }

  return (
    <div
      role="img"
      aria-label="Interactive avatar of Oliver Okeyo Onunga"
      className={`relative touch-pan-y select-none overflow-hidden ${className}`}
      onPointerDown={moveToPointer}
      onPointerMove={moveToPointer}
      onPointerLeave={returnToCentre}
      onPointerCancel={returnToCentre}
    >
      {FRAME_NUMBERS.map((n) => (
        // Plain <img> on purpose: next/image would lazy-load and re-optimise every frame
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={n}
          ref={(el) => {
            if (el) images.current.set(n, el)
            else images.current.delete(n)
          }}
          src={frameUrl(n)}
          alt=""
          aria-hidden="true"
          draggable={false}
          loading="eager"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
          style={{ opacity: n === clampFrame(CENTRE_FRAME) ? 1 : 0 }}
        />
      ))}
    </div>
  )
}
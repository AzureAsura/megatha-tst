'use client'

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useSpring,
} from 'framer-motion'

export type LogoItem =
  | {
      node: React.ReactNode
      href?: string
      title?: string
      ariaLabel?: string
    }
  | {
      src: string
      alt?: string
      href?: string
      title?: string
      srcSet?: string
      sizes?: string
      width?: number
      height?: number
    }

export interface LogoLoopProps {
  logos: LogoItem[]
  speed?: number
  direction?: 'left' | 'right' | 'up' | 'down'
  width?: number | string
  logoHeight?: number
  gap?: number
  pauseOnHover?: boolean
  hoverSpeed?: number
  fadeOut?: boolean
  fadeOutColor?: string
  scaleOnHover?: boolean
  renderItem?: (item: LogoItem, key: React.Key) => React.ReactNode
  ariaLabel?: string
  className?: string
  style?: React.CSSProperties
}

const toCssLength = (value?: number | string): string | undefined =>
  typeof value === 'number' ? `${value}px` : (value ?? undefined)

const cx = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(' ')

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

interface LogoItemProps {
  item: LogoItem
  isVertical: boolean
  logoHeight: number
  gap: number
  scaleOnHover: boolean
  renderItem?: (item: LogoItem, key: React.Key) => React.ReactNode
  itemKey: React.Key
}

const LogoItemEl = React.memo<LogoItemProps>(
  ({ item, isVertical, logoHeight, gap, scaleOnHover, renderItem, itemKey }) => {
    const [hovered, setHovered] = useState(false)

    if (renderItem) {
      return (
        <li
          role="listitem"
          style={{
            flexShrink: 0,
            marginRight: isVertical ? 0 : gap,
            marginBottom: isVertical ? gap : 0,
          }}
        >
          {renderItem(item, itemKey)}
        </li>
      )
    }

    const isNodeItem = 'node' in item

    const scaleAnimation = scaleOnHover && hovered ? { scale: 1.2 } : { scale: 1 }
    const scaleTransition = { type: 'spring' as const, stiffness: 300, damping: 20 }

    const content = isNodeItem ? (
      <motion.span
        style={{ display: 'inline-flex', alignItems: 'center' }}
        animate={scaleAnimation}
        transition={scaleTransition}
      >
        {(item as any).node}
      </motion.span>
    ) : (
      <motion.img
        src={(item as any).src}
        srcSet={(item as any).srcSet}
        sizes={(item as any).sizes}
        width={(item as any).width}
        height={(item as any).height}
        alt={(item as any).alt ?? ''}
        title={(item as any).title}
        loading="lazy"
        decoding="async"
        draggable={false}
        style={{
          height: logoHeight,
          width: 'auto',
          display: 'block',
          objectFit: 'contain',
          WebkitUserDrag: 'none',
          pointerEvents: 'none',
        } as React.CSSProperties}
        animate={scaleAnimation}
        transition={scaleTransition}
      />
    )

    const itemAriaLabel = isNodeItem
      ? ((item as any).ariaLabel ?? (item as any).title)
      : ((item as any).alt ?? (item as any).title)

    const inner = (item as any).href ? (
      <a
        href={(item as any).href}
        aria-label={itemAriaLabel || 'logo link'}
        target="_blank"
        rel="noreferrer noopener"
        style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}
      >
        {content}
      </a>
    ) : (
      content
    )

    return (
      <li
        role="listitem"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          flexShrink: 0,
          marginRight: isVertical ? 0 : gap,
          marginBottom: isVertical ? gap : 0,
          overflow: 'visible',
        }}
      >
        {inner}
      </li>
    )
  }
)

LogoItemEl.displayName = 'LogoItemEl'

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------

export const LogoLoop = React.memo<LogoLoopProps>(
  ({
    logos,
    speed = 120,
    direction = 'left',
    width = '100%',
    logoHeight = 28,
    gap = 32,
    pauseOnHover,
    hoverSpeed,
    fadeOut = false,
    fadeOutColor,
    scaleOnHover = false,
    renderItem,
    ariaLabel = 'Partner logos',
    className,
    style,
  }) => {
    const containerRef = useRef<HTMLDivElement>(null)
    const seqRef = useRef<HTMLUListElement>(null)

    const [seqSize, setSeqSize] = useState(0)
    const [copyCount, setCopyCount] = useState(2)
    const [isHovered, setIsHovered] = useState(false)

    const isVertical = direction === 'up' || direction === 'down'

    // --- Velocity -----------------------------------------------------------

    const baseVelocity = useMemo(() => {
      const magnitude = Math.abs(speed)
      const dirSign = direction === 'left' || direction === 'up' ? 1 : -1
      const speedSign = speed < 0 ? -1 : 1
      return magnitude * dirSign * speedSign
    }, [speed, direction])

    const targetVelocity = useMemo(() => {
      if (isHovered) {
        if (hoverSpeed !== undefined) return hoverSpeed
        if (pauseOnHover === true) return 0
      }
      return baseVelocity
    }, [isHovered, hoverSpeed, pauseOnHover, baseVelocity])

    // Smooth velocity via spring (equivalent to the original exp-decay easing)
    const smoothVelocity = useSpring(targetVelocity, {
      damping: 50,
      stiffness: 400,
      mass: 0.5,
    })

    useEffect(() => {
      smoothVelocity.set(targetVelocity)
    }, [targetVelocity, smoothVelocity])

    // --- Offset motion value ------------------------------------------------

    const offset = useMotionValue(0)

    const x = useMotionValue(0)
    const y = useMotionValue(0)

    useAnimationFrame((_, delta) => {
      if (seqSize === 0) return
      const vel = smoothVelocity.get()
      const dt = delta / 1000
      let next = offset.get() + vel * dt
      next = ((next % seqSize) + seqSize) % seqSize
      offset.set(next)
      if (isVertical) {
        y.set(-next)
      } else {
        x.set(-next)
      }
    })

    // --- Measure sequence size ---------------------------------------------

    const measure = useCallback(() => {
      const seq = seqRef.current
      const container = containerRef.current
      if (!seq || !container) return
      const rect = seq.getBoundingClientRect()
      const size = Math.ceil(isVertical ? rect.height : rect.width)
      if (size > 0) {
        setSeqSize(size)
        const containerSize = isVertical
          ? (container.parentElement?.clientHeight ?? size)
          : container.clientWidth
        const needed = Math.ceil(containerSize / size) + 2
        setCopyCount(Math.max(2, needed))
      }
    }, [isVertical])

    useEffect(() => {
      measure()
      const ro = new ResizeObserver(measure)
      if (seqRef.current) ro.observe(seqRef.current)
      if (containerRef.current) ro.observe(containerRef.current)
      return () => ro.disconnect()
    }, [logos, gap, logoHeight, isVertical, measure])

    // Wait for images to load before measuring
    useEffect(() => {
      const images = seqRef.current?.querySelectorAll('img') ?? []
      if (images.length === 0) { measure(); return }
      let remaining = images.length
      const onLoad = () => { if (--remaining === 0) measure() }
      images.forEach(img => {
        if ((img as HTMLImageElement).complete) onLoad()
        else {
          img.addEventListener('load', onLoad, { once: true })
          img.addEventListener('error', onLoad, { once: true })
        }
      })
      return () => {
        images.forEach(img => {
          img.removeEventListener('load', onLoad)
          img.removeEventListener('error', onLoad)
        })
      }
    }, [logos, gap, logoHeight, isVertical, measure])

    // --- Fade overlay color ------------------------------------------------

    const fadeColor = fadeOutColor
      ? fadeOutColor
      : 'var(--logoloop-fadeColorAuto, #ffffff)'

    // --- Render -------------------------------------------------------------

    return (
      <div
        ref={containerRef}
        role="region"
        aria-label={ariaLabel}
        className={cx('relative', className)}
        style={{
          overflow: 'hidden',
          width: toCssLength(width) ?? '100%',
          '--logoloop-gap': `${gap}px`,
          '--logoloop-logoHeight': `${logoHeight}px`,
          '--logoloop-fadeColorAuto': '#ffffff',
        } as React.CSSProperties}
      >
        {/* Fade edges */}
        {fadeOut && !isVertical && (
          <>
            <div
              aria-hidden
              style={{
                pointerEvents: 'none',
                position: 'absolute',
                inset: '0 auto 0 0',
                width: 'clamp(24px, 8%, 120px)',
                background: `linear-gradient(to right, ${fadeColor} 0%, rgba(0,0,0,0) 100%)`,
                zIndex: 10,
              }}
            />
            <div
              aria-hidden
              style={{
                pointerEvents: 'none',
                position: 'absolute',
                inset: '0 0 0 auto',
                width: 'clamp(24px, 8%, 120px)',
                background: `linear-gradient(to left, ${fadeColor} 0%, rgba(0,0,0,0) 100%)`,
                zIndex: 10,
              }}
            />
          </>
        )}
        {fadeOut && isVertical && (
          <>
            <div
              aria-hidden
              style={{
                pointerEvents: 'none',
                position: 'absolute',
                inset: '0 0 auto 0',
                height: 'clamp(24px, 8%, 120px)',
                background: `linear-gradient(to bottom, ${fadeColor} 0%, rgba(0,0,0,0) 100%)`,
                zIndex: 10,
              }}
            />
            <div
              aria-hidden
              style={{
                pointerEvents: 'none',
                position: 'absolute',
                inset: 'auto 0 0 0',
                height: 'clamp(24px, 8%, 120px)',
                background: `linear-gradient(to top, ${fadeColor} 0%, rgba(0,0,0,0) 100%)`,
                zIndex: 10,
              }}
            />
          </>
        )}

        {/* Scrolling track */}
        <motion.div
          style={{
            display: 'flex',
            flexDirection: isVertical ? 'column' : 'row',
            width: isVertical ? '100%' : 'max-content',
            userSelect: 'none',
            willChange: 'transform',
            x: isVertical ? 0 : x,
            y: isVertical ? y : 0,
          }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {Array.from({ length: copyCount }, (_, ci) => (
            <ul
              key={ci}
              ref={ci === 0 ? seqRef : undefined}
              role="list"
              aria-hidden={ci > 0 ? true : undefined}
              style={{
                display: 'flex',
                flexDirection: isVertical ? 'column' : 'row',
                alignItems: 'center',
                listStyle: 'none',
                margin: 0,
                padding: 0,
              }}
            >
              {logos.map((item, i) => (
                <LogoItemEl
                  key={`${ci}-${i}`}
                  itemKey={`${ci}-${i}`}
                  item={item}
                  isVertical={isVertical}
                  logoHeight={logoHeight}
                  gap={gap}
                  scaleOnHover={scaleOnHover}
                  renderItem={renderItem}
                />
              ))}
            </ul>
          ))}
        </motion.div>
      </div>
    )
  }
)

LogoLoop.displayName = 'LogoLoop'

export default LogoLoop
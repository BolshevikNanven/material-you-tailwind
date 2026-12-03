'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

// ButtonGroupDefaults.ExpandedRatio: the pressed item grows by 15% of its width, taken from its neighbors.
const EXPANDED_RATIO = 0.15
// animateWidth's default compression limit (ButtonDefaults.ContentPadding): a neighbor never gives up more than this.
const COMPRESSION_LIMIT = 16
// MotionScheme.expressive() fastSpatialSpec (damping 0.6, stiffness 800), sampled into `linear()` over this duration.
const SPRING_DURATION = 400
const SPRING_EASING =
    'linear(0,0.054,0.185,0.352,0.527,0.69,0.827,0.934,1.011,1.06,1.086,1.095,1.091,1.079,1.063,1.047,1.031,1.018,1.007,1,0.995,0.992,0.991,0.991,0.992,0.994,0.995,0.997,0.998,0.999,1,1,1)'

// Width and shape follow the spring (400ms = SPRING_DURATION); colors keep the buttons' own short fade.
const transition =
    '*:[transition:width_400ms_var(--button-group-spring),border-radius_400ms_var(--button-group-spring),color_150ms_ease,background-color_150ms_ease,border-color_150ms_ease,box-shadow_150ms_ease] motion-reduce:*:transition-none'

// Corner targets come from the Button tokens per size (xs = XS, sm = S, md is treated as S, lg = M). "Full" is written as the
// exact half height: a 999px radius is clamped by the browser, so most of the morph would happen in the first frames.
const buttonGroupVariants = cva('flex', {
    variants: {
        variant: {
            standard: [
                'gap-2',
                // Selected: round buttons square up, square buttons become fully round.
                '*:data-[state=on]:data-[square=false]:rounded-xl *:data-[state=on]:data-[square=false]:data-[size=lg]:rounded-2xl',
                '*:data-[state=on]:data-[square=true]:data-[size=xs]:rounded-[16px] *:data-[state=on]:data-[square=true]:data-[size=sm]:rounded-[20px] *:data-[state=on]:data-[square=true]:data-[size=md]:rounded-[24px] *:data-[state=on]:data-[square=true]:data-[size=lg]:rounded-[28px]',
                // Pressed: both shapes square up, and pressed wins over selected.
                '*:active:rounded-lg! *:data-[size=lg]:active:rounded-xl!',
            ],
            connected: [
                'gap-0.5',
                // Outer corners stay fully round, inner corners are 8px. Outer corners use the exact half height too:
                // springing from a clamped 9999px down to the selected radius overshoots below zero and flashes square.
                '*:not-first:rounded-l-lg *:not-last:rounded-r-lg *:first:rounded-l-full *:last:rounded-r-full',
                '*:first:data-[size=xs]:rounded-l-[16px] *:first:data-[size=sm]:rounded-l-[20px] *:first:data-[size=md]:rounded-l-[24px] *:first:data-[size=lg]:rounded-l-[28px]',
                '*:last:data-[size=xs]:rounded-r-[16px] *:last:data-[size=sm]:rounded-r-[20px] *:last:data-[size=md]:rounded-r-[24px] *:last:data-[size=lg]:rounded-r-[28px]',
                // Selected: the whole button becomes fully round.
                '*:data-[state=on]:data-[size=xs]:rounded-[16px] *:data-[state=on]:data-[size=sm]:rounded-[20px] *:data-[state=on]:data-[size=md]:rounded-[24px] *:data-[state=on]:data-[size=lg]:rounded-[28px]',
                // Pressed: inner corners tighten to 4px, and pressed wins over selected.
                '*:not-first:active:rounded-l-sm! *:not-last:active:rounded-r-sm!',
            ],
        },
    },
    defaultVariants: {
        variant: 'standard',
    },
})

// Compose ButtonGroup's measure step: a middle item takes up to half its growth from each neighbor, an edge item takes
// it all from its only neighbor, and every neighbor gives up at most COMPRESSION_LIMIT. The group's width never changes.
function expandedWidths(widths: number[], index: number) {
    const next = [...widths]
    const last = widths.length - 1
    if (last < 1) return next

    if (index > 0 && index < last) {
        const growth = Math.min((EXPANDED_RATIO * widths[index]) / 2, COMPRESSION_LIMIT)
        next[index - 1] -= growth
        next[index + 1] -= growth
        next[index] += growth * 2
    } else {
        const neighbor = index === 0 ? 1 : last - 1
        const growth = Math.min(EXPANDED_RATIO * widths[index], COMPRESSION_LIMIT)
        next[neighbor] -= growth
        next[index] += growth
    }
    return next
}

function useExpandOnPress(enabled: boolean) {
    const ref = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        const group = ref.current
        if (!enabled || !group) return

        let pressed: HTMLElement | null = null
        let resting: number[] | null = null
        let clearTimer: ReturnType<typeof setTimeout> | undefined

        const items = () => Array.from(group.children) as HTMLElement[]

        const press = (target: EventTarget | null) => {
            let item = target instanceof Element ? target : null
            while (item && item.parentElement !== group) item = item.parentElement
            if (!(item instanceof HTMLElement) || item.matches(':disabled, [aria-disabled=true]')) return

            const children = items()
            clearTimeout(clearTimer)
            // While a release is still settling, keep measuring from the resting widths, not the animated ones.
            if (!resting) {
                resting = children.map(child => child.getBoundingClientRect().width)
                // `auto` → px doesn't transition, so pin the resting widths first and flush them. (A bare
                // `void group.offsetWidth` gets stripped by the React Compiler as dead code; a call survives.)
                children.forEach((child, i) => (child.style.width = `${resting![i]}px`))
                group.getBoundingClientRect()
            }
            pressed = item
            const widths = expandedWidths(resting, children.indexOf(item))
            children.forEach((child, i) => (child.style.width = `${widths[i]}px`))
        }

        const release = () => {
            if (!pressed || !resting) return
            pressed = null
            const children = items()
            children.forEach((child, i) => (child.style.width = `${resting![i]}px`))
            // Hand the width back to the layout once the spring has settled.
            clearTimer = setTimeout(() => {
                children.forEach(child => child.style.removeProperty('width'))
                resting = null
            }, SPRING_DURATION)
        }

        const onPointerDown = (event: PointerEvent) => {
            if (event.button === 0) press(event.target)
        }
        const onKeyDown = (event: KeyboardEvent) => {
            if (!event.repeat && (event.key === ' ' || event.key === 'Enter')) press(event.target)
        }
        const onKeyUp = (event: KeyboardEvent) => {
            if (event.key === ' ' || event.key === 'Enter') release()
        }
        // Only the pressed item losing focus ends a press. Pressing a sibling moves focus off the previously clicked
        // item right after its pointerdown, and that focusout must not cancel the new press.
        const onFocusOut = (event: FocusEvent) => {
            if (pressed && event.target instanceof Node && pressed.contains(event.target)) release()
        }

        group.addEventListener('pointerdown', onPointerDown)
        group.addEventListener('keydown', onKeyDown)
        group.addEventListener('keyup', onKeyUp)
        group.addEventListener('focusout', onFocusOut)
        window.addEventListener('pointerup', release)
        window.addEventListener('pointercancel', release)
        return () => {
            clearTimeout(clearTimer)
            items().forEach(child => child.style.removeProperty('width'))
            group.removeEventListener('pointerdown', onPointerDown)
            group.removeEventListener('keydown', onKeyDown)
            group.removeEventListener('keyup', onKeyUp)
            group.removeEventListener('focusout', onFocusOut)
            window.removeEventListener('pointerup', release)
            window.removeEventListener('pointercancel', release)
        }
    }, [enabled])

    return ref
}

function ButtonGroup({
    variant,
    className,
    style,
    ...props
}: React.ComponentProps<'div'> & VariantProps<typeof buttonGroupVariants>) {
    // Connected groups keep their widths; only standard groups expand the pressed item.
    const ref = useExpandOnPress(variant !== 'connected')

    return (
        <div
            ref={ref}
            role='group'
            data-slot='button-group'
            className={cn(buttonGroupVariants({ variant }), transition, className)}
            style={{ '--button-group-spring': SPRING_EASING, ...style } as React.CSSProperties}
            {...props}
        />
    )
}

export { ButtonGroup }

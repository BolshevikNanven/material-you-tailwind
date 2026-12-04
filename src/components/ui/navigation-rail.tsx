'use client'

import { cn } from '@/lib/utils'
import { cva } from 'class-variance-authority'
import React from 'react'
import { Ripple } from './ripple'

import * as Dialog from '@radix-ui/react-dialog'
import { Slot } from '@radix-ui/react-slot'

// Material Symbols (Apache License 2.0), inlined so the component needs no icon package.
function MenuOpenIcon(props: React.ComponentProps<'svg'>) {
    return (
        <svg width='1em' height='1em' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' {...props}>
            <path d='M4 18q-.425 0-.712-.288T3 17t.288-.712T4 16h11q.425 0 .713.288T16 17t-.288.713T15 18zm14.9-1.7l-3.6-3.6q-.3-.3-.3-.7t.3-.7l3.6-3.6q.275-.275.7-.275t.7.275t.275.7t-.275.7L17.4 12l2.9 2.9q.275.275.275.7t-.275.7t-.7.275t-.7-.275M4 13q-.425 0-.712-.288T3 12t.288-.712T4 11h8q.425 0 .713.288T13 12t-.288.713T12 13zm0-5q-.425 0-.712-.288T3 7t.288-.712T4 6h11q.425 0 .713.288T16 7t-.288.713T15 8z' />
        </svg>
    )
}

function MenuIcon(props: React.ComponentProps<'svg'>) {
    return (
        <svg width='1em' height='1em' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' {...props}>
            <path d='M4 18q-.425 0-.712-.288T3 17t.288-.712T4 16h16q.425 0 .713.288T21 17t-.288.713T20 18zm0-5q-.425 0-.712-.288T3 12t.288-.712T4 11h16q.425 0 .713.288T21 12t-.288.713T20 13zm0-5q-.425 0-.712-.288T3 7t.288-.712T4 6h16q.425 0 .713.288T21 7t-.288.713T20 8z' />
        </svg>
    )
}

export type NavigationVariant = 'persistent' | 'modal' | 'hidden'

interface NavigationContextValue {
    variant: NavigationVariant
    contained: boolean
    expanded: boolean
    setExpanded: React.Dispatch<React.SetStateAction<boolean>>
    portalContainer: HTMLElement | null
    setPortalContainer: (node: HTMLElement | null) => void
}

interface RailProps {
    variant?: NavigationVariant
    contained?: boolean
    expanded?: boolean
    onExpand?: (value: boolean) => void
    children: React.ReactNode
}

const NavigationContext = React.createContext<NavigationContextValue>({
    variant: 'persistent',
    expanded: false,
    contained: false,
    setExpanded: () => {},
    portalContainer: null,
    setPortalContainer: () => {},
})

// MD3 Expressive default spatial spring (damping 0.9, stiffness 700), sampled as CSS linear().
const SPRING_EASING = 'linear(0,0.1,0.295,0.493,0.658,0.782,0.868,0.924,0.959,0.98,0.992,0.998,1,1.001,1.002,1.001,1)'
const SPRING_DURATION = 320

function prefersReducedMotion() {
    return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

type Box = { x: number; y: number; width: number; height: number }

function measure(el: HTMLElement | null, origin: DOMRect): Box | null {
    if (!el) return null
    const rect = el.getBoundingClientRect()
    return { x: rect.left - origin.left, y: rect.top - origin.top, width: rect.width, height: rect.height }
}

type MorphRefs = {
    shape: React.RefObject<HTMLElement | null>
    icon: React.RefObject<HTMLElement | null>
    label: React.RefObject<HTMLElement | null>
}
type MorphSnapshot = { item: DOMRect; icon: Box | null; label: Box | null }

// The item element, found through its shape (always a direct child) rather than a ref on the item:
// with `asChild`, Slot composes a new ref callback every render, so React detaches the item's ref
// during the commit and only re-attaches it after the children's componentDidUpdate has run.
function itemOf(refs: MorphRefs) {
    return refs.shape.current?.parentElement ?? null
}

// Morphs an item between its vertical (collapsed) and horizontal (expanded) layouts: the item
// animates its size while the icon and label slide (FLIP) from where they were. A class is used
// because getSnapshotBeforeUpdate is the one place React lets us read the old layout before the
// DOM changes; reading rects (not offsets) also captures an in-flight morph, so reversing is smooth.
class ItemMorph extends React.Component<{ expanded: boolean; refs: MorphRefs }> {
    getSnapshotBeforeUpdate(prev: { expanded: boolean }): MorphSnapshot | null {
        const itemEl = itemOf(this.props.refs)
        if (prev.expanded === this.props.expanded || !itemEl) return null
        const item = itemEl.getBoundingClientRect()
        return {
            item,
            icon: measure(this.props.refs.icon.current, item),
            label: measure(this.props.refs.label.current, item),
        }
    }

    componentDidUpdate(_prev: unknown, _state: unknown, before: MorphSnapshot | null) {
        const { icon: iconRef, label: labelRef } = this.props.refs
        const itemEl = itemOf(this.props.refs)
        if (!before || !itemEl || prefersReducedMotion()) return

        const targets = [itemEl, iconRef.current, labelRef.current].filter(Boolean) as HTMLElement[]
        targets.forEach(el => el.getAnimations().forEach(a => a.cancel()))

        // Measure every target before animating anything: the item's size animation applies immediately.
        const item = itemEl.getBoundingClientRect()
        const icon = measure(iconRef.current, item)
        const label = measure(labelRef.current, item)
        const options: KeyframeAnimationOptions = { duration: SPRING_DURATION, easing: SPRING_EASING }

        itemEl.animate(
            [
                { width: `${before.item.width}px`, height: `${before.item.height}px` },
                { width: `${item.width}px`, height: `${item.height}px` },
            ],
            options,
        )

        const slide = (el: HTMLElement | null, from: Box | null, to: Box | null, scale: boolean) => {
            if (!el || !from || !to || !to.width) return
            const s = scale ? from.width / to.width : 1
            el.animate(
                [{ transform: `translate(${from.x - to.x}px, ${from.y - to.y}px) scale(${s})` }, { transform: 'none' }],
                options,
            )
        }
        slide(iconRef.current, before.icon, icon, false)
        slide(labelRef.current, before.label, label, true)
    }

    render() {
        return null
    }
}

// Shared Tailwind classes for the spring; kept as literals so Tailwind can see them.
const SPRING =
    'duration-320 ease-[linear(0,0.1,0.295,0.493,0.658,0.782,0.868,0.924,0.959,0.98,0.992,0.998,1,1.001,1.002,1.001,1)] motion-reduce:transition-none'

const railItemVariants = cva(
    'group/navigation-rail-item relative mx-4 flex shrink-0 cursor-pointer text-on-surface-variant outline-none select-none',
    {
        variants: {
            horizon: {
                true: 'h-14 w-fit flex-row items-start gap-2 px-4 pt-4 text-sm',
                false: 'mb-1 h-16 w-14 flex-col items-start gap-2 pt-2.5 text-xs',
            },
        },
        defaultVariants: {
            horizon: false,
        },
    },
)

type NavigationRailItemProps = React.ComponentProps<'button'> & {
    icon: React.ReactNode
    /** Icon shown while the item is active, usually the filled version of `icon`. */
    activeIcon?: React.ReactNode
    /** A `<Badge />` anchored to the icon. */
    badge?: React.ReactNode
    active?: boolean
    asChild?: boolean
}

const NavigationRailItem = React.memo(function NavigationRailItem({
    active = false,
    icon,
    activeIcon,
    badge,
    className,
    children,
    asChild,
    ref,
    ...props
}: NavigationRailItemProps) {
    const { expanded } = React.useContext(NavigationContext)
    const Comp = asChild ? Slot : 'button'

    const iconRef = React.useRef<HTMLSpanElement>(null)
    const labelRef = React.useRef<HTMLSpanElement>(null)
    const shapeRef = React.useRef<HTMLSpanElement>(null)
    const [morphRefs] = React.useState<MorphRefs>(() => ({
        shape: shapeRef,
        icon: iconRef,
        label: labelRef,
    }))

    // The active indicator, state layer, ripple and focus ring share one shape that morphs with the item.
    const shape = cn(
        'absolute left-0 w-full rounded-full transition-[top,height,scale]',
        SPRING,
        expanded ? 'top-0 h-full' : 'top-1.5 h-8',
    )

    const Adornments = (child: React.ReactNode) => (
        <>
            <ItemMorph expanded={expanded} refs={morphRefs} />
            <span aria-hidden='true' className={cn(shape, 'bg-secondary-container', active ? 'scale-x-100' : 'scale-x-0')} />
            <span
                ref={shapeRef}
                aria-hidden='true'
                className={cn(
                    shape,
                    'group-focus-visible/navigation-rail-item:outline-3 group-focus-visible/navigation-rail-item:outline-offset-2 group-focus-visible/navigation-rail-item:outline-secondary group-focus-visible/navigation-rail-item:outline-solid',
                    active
                        ? 'group-hover/navigation-rail-item:bg-on-secondary-container/8 group-focus-visible/navigation-rail-item:bg-on-secondary-container/10 group-active/navigation-rail-item:bg-on-secondary-container/10'
                        : 'group-hover/navigation-rail-item:bg-on-surface-variant/8 group-focus-visible/navigation-rail-item:bg-on-surface-variant/10 group-active/navigation-rail-item:bg-on-surface-variant/10',
                )}
            />
            <Ripple className={cn(shape, 'rounded-full', active ? 'text-on-secondary-container' : 'text-on-surface-variant')} />
            <span
                ref={iconRef}
                data-slot='navigation-rail-item-icon'
                className={cn(
                    'relative z-10 flex size-6 shrink-0 items-center justify-center transition-colors [&>:is(i,svg)]:size-6',
                    !expanded && 'ml-4',
                    active ? 'text-on-secondary-container' : 'text-on-surface-variant',
                )}
            >
                {active && activeIcon ? activeIcon : icon}
                {badge && (
                    <span className='absolute -top-0.5 left-3 flex has-data-[size=sm]:top-0 has-data-[size=sm]:left-4.5'>
                        {badge}
                    </span>
                )}
            </span>
            <span
                ref={labelRef}
                data-slot='navigation-rail-item-label'
                className={cn(
                    'relative z-10 origin-top-left whitespace-nowrap transition-colors',
                    // Both layouts are anchored to the top-left, so the item's size animation never moves its content.
                    expanded ? 'mt-0.5' : 'ml-7 -translate-x-1/2',
                    active && (expanded ? 'text-on-secondary-container' : 'text-secondary'),
                )}
            >
                {child}
            </span>
        </>
    )

    return (
        <Comp
            ref={ref}
            data-slot='navigation-rail-item'
            data-active={active}
            aria-current={active ? 'page' : undefined}
            {...(asChild ? {} : { type: 'button' as const })}
            className={railItemVariants({ horizon: expanded, className })}
            {...props}
        >
            {asChild && React.isValidElement(children)
                ? React.cloneElement(children as React.ReactElement<React.PropsWithChildren>, {
                      children: Adornments((children as React.ReactElement<React.PropsWithChildren>).props.children),
                  })
                : Adornments(children)}
        </Comp>
    )
})

function NavigationRailContent({ className, children, ...props }: React.HTMLAttributes<HTMLElement>) {
    const { variant, expanded, setExpanded, contained, setPortalContainer, ...ctx } = React.useContext(NavigationContext)
    const anchorRef = React.useRef<HTMLSpanElement>(null)

    React.useLayoutEffect(() => {
        if (contained && variant === 'modal' && anchorRef.current) {
            setPortalContainer(anchorRef.current.parentElement)
        }
    }, [contained, variant, setPortalContainer])

    const subContextValue = React.useMemo(
        () => ({
            ...ctx,
            variant,
            contained,
            setPortalContainer,
            expanded: variant === 'persistent' ? expanded : false,
            setExpanded,
            portalContainer: null,
        }),
        [ctx, variant, contained, setPortalContainer, expanded, setExpanded],
    )

    return (
        <>
            <span ref={anchorRef} className='hidden' aria-hidden='true' />
            {variant !== 'hidden' && (
                <nav
                    data-slot='navigation-rail'
                    className={cn(
                        'relative flex h-full flex-col pt-4 transition-[width]',
                        SPRING,
                        expanded && variant === 'persistent' ? 'w-55' : 'w-22',
                        className,
                    )}
                    {...props}
                >
                    <NavigationContext.Provider value={subContextValue}>{children}</NavigationContext.Provider>
                </nav>
            )}
            {variant !== 'persistent' && (
                <RailModalContent className={className} {...props}>
                    {children}
                </RailModalContent>
            )}
        </>
    )
}

function RailModalContent({ className, children, ...props }: React.HTMLAttributes<HTMLElement>) {
    const { variant, expanded, setExpanded, portalContainer, ...ctx } = React.useContext(NavigationContext)
    // Radix only returns focus to a Dialog.Trigger, so remember what opened the rail ourselves.
    const returnFocusRef = React.useRef<HTMLElement | null>(null)

    const modalContextValue = React.useMemo(
        () => ({
            ...ctx,
            variant,
            expanded: true,
            setExpanded,
            portalContainer,
        }),
        [ctx, setExpanded, portalContainer, variant],
    )

    return (
        <Dialog.Root open={expanded} onOpenChange={setExpanded}>
            <Dialog.Portal container={portalContainer}>
                <Dialog.Overlay className='absolute inset-0 z-98 bg-scrim/32 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0' />
                <Dialog.Content
                    aria-describedby={undefined}
                    onOpenAutoFocus={() => {
                        returnFocusRef.current = document.activeElement as HTMLElement | null
                    }}
                    onCloseAutoFocus={e => {
                        e.preventDefault()
                        returnFocusRef.current?.focus()
                    }}
                    className={cn(
                        'absolute top-0 left-0 z-99 flex h-full w-55 flex-col rounded-r-2xl bg-surface-container pt-4 transition-all duration-300 ease-out outline-none',
                        expanded ? 'animate-in slide-in-from-left-100' : 'animate-out slide-out-to-left-100',
                        variant === 'modal' && 'shadow-elevation-2',
                        className,
                    )}
                    {...props}
                >
                    <Dialog.Title className='sr-only'>Navigation</Dialog.Title>
                    <NavigationContext.Provider value={modalContextValue}>{children}</NavigationContext.Provider>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}

const NavigationRailMenu = React.memo(function NavigationRailMenu({
    className,
    children,
    ...props
}: React.ComponentProps<'div'>) {
    const { expanded } = React.useContext(NavigationContext)

    return (
        <div className={cn('mx-4 mb-2 flex flex-col gap-1', expanded ? 'w-fit' : 'w-14', className)} {...props}>
            {children}
        </div>
    )
})

const NavigationRailTrigger = React.memo(function NavigationRailTrigger({
    onClick,
    className,
    asChild = false,
    ...props
}: React.ComponentProps<'button'> & { asChild?: boolean }) {
    const { expanded, setExpanded, variant, contained, setPortalContainer } = React.useContext(NavigationContext)
    const triggerRef = React.useRef<HTMLButtonElement>(null)

    const Comp = asChild ? Slot : 'button'

    React.useLayoutEffect(() => {
        if (contained && variant === 'hidden' && triggerRef.current) {
            setPortalContainer(triggerRef.current.parentElement)
        }
    }, [contained, variant, setPortalContainer])

    if (asChild) {
        return (
            <Comp
                ref={triggerRef}
                aria-expanded={expanded}
                onClick={e => {
                    setExpanded(prev => !prev)
                    onClick?.(e)
                }}
                className={className}
                {...props}
            />
        )
    }

    return (
        <button
            type='button'
            aria-expanded={expanded}
            aria-label={expanded ? 'Collapse navigation' : 'Expand navigation'}
            className={cn(
                'flex size-14 cursor-pointer rounded-full text-on-surface-variant transition-colors outline-none hover:bg-on-surface-variant/8 focus-visible:bg-on-surface-variant/10 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-secondary focus-visible:outline-solid',
                className,
            )}
            onClick={e => {
                setExpanded(prev => !prev)
                onClick?.(e)
            }}
            {...props}
        >
            <Ripple />
            {expanded ? <MenuOpenIcon className='m-auto size-6' /> : <MenuIcon className='m-auto size-6' />}
        </button>
    )
})

function NavigationRail({ variant = 'persistent', expanded: expandedProp, onExpand, contained = false, children }: RailProps) {
    const [internalExpanded, setInternalExpanded] = React.useState(false)

    const isControlled = expandedProp !== undefined
    const expanded = isControlled ? expandedProp : internalExpanded

    const [portalContainer, setPortalContainer] = React.useState<HTMLElement | null>(null)

    React.useEffect(() => {
        if (!contained) {
            setPortalContainer(null)
        }
    }, [contained])

    const setExpanded = React.useCallback<React.Dispatch<React.SetStateAction<boolean>>>(
        action => {
            const nextValue = typeof action === 'function' ? (action as (prev: boolean) => boolean)(expanded) : action

            if (!isControlled) {
                setInternalExpanded(nextValue)
            }
            if (nextValue !== expanded) {
                onExpand?.(nextValue)
            }
        },
        [isControlled, expanded, onExpand],
    )

    const contextValue = React.useMemo(
        () => ({
            contained,
            variant,
            expanded,
            setExpanded,
            portalContainer,
            setPortalContainer,
        }),
        [contained, variant, expanded, setExpanded, portalContainer],
    )

    return <NavigationContext.Provider value={contextValue}>{children}</NavigationContext.Provider>
}

export { NavigationRail, NavigationRailContent, NavigationRailMenu, NavigationRailTrigger, NavigationRailItem }

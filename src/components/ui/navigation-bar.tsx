'use client'

import { cn } from '@/lib/utils'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import React from 'react'
import { Ripple } from './ripple'

// MD3 Expressive default spatial spring (damping 0.9, stiffness 700), sampled as CSS linear().
// Kept as a literal so Tailwind can see it.
const SPRING =
    'duration-320 ease-[linear(0,0.1,0.295,0.493,0.658,0.782,0.868,0.924,0.959,0.98,0.992,0.998,1,1.001,1.002,1.001,1)] motion-reduce:transition-none'

export type NavigationBarLayout = 'vertical' | 'horizontal'

const NavigationBarContext = React.createContext<{ layout: NavigationBarLayout }>({ layout: 'vertical' })

const itemVariants = cva(
    'group/navigation-bar-item relative flex cursor-pointer items-center justify-center gap-1 text-xs font-medium text-on-surface-variant outline-none select-none',
    {
        variants: {
            layout: {
                // Label under a 56x32 indicator, the item fills its share of the bar.
                vertical: 'h-full min-w-0 flex-1 flex-col justify-start',
                // Icon and label side by side inside a 40dp pill.
                horizontal: 'mx-5 h-10 px-4',
            },
        },
        defaultVariants: {
            layout: 'vertical',
        },
    },
)

type NavigationBarItemProps = React.ComponentProps<'button'> & {
    icon: React.ReactNode
    /** Icon shown while the item is active, usually the filled version of `icon`. */
    activeIcon?: React.ReactNode
    /** A `<Badge />` anchored to the icon. */
    badge?: React.ReactNode
    active?: boolean
    asChild?: boolean
}

function NavigationBarItem({
    active = false,
    icon,
    activeIcon,
    badge,
    className,
    asChild,
    children,
    ...props
}: NavigationBarItemProps) {
    const { layout } = React.useContext(NavigationBarContext)
    const horizontal = layout === 'horizontal'
    const Comp = asChild ? Slot : 'button'

    // The active indicator, state layer, ripple and focus ring share one shape.
    const shape = cn(
        'absolute rounded-full',
        horizontal ? 'inset-0' : 'top-0 left-1/2 h-8 w-14 -translate-x-1/2',
    )

    const Adornments = (child: React.ReactNode) => (
        <>
            <span
                aria-hidden='true'
                className={cn(
                    shape,
                    'bg-secondary-container transition-[scale]',
                    SPRING,
                    active ? 'scale-x-100' : 'scale-x-0',
                )}
            />
            <span
                aria-hidden='true'
                className={cn(
                    shape,
                    'group-focus-visible/navigation-bar-item:outline-3 group-focus-visible/navigation-bar-item:outline-offset-2 group-focus-visible/navigation-bar-item:outline-secondary group-focus-visible/navigation-bar-item:outline-solid',
                    active
                        ? 'group-hover/navigation-bar-item:bg-on-secondary-container/8 group-focus-visible/navigation-bar-item:bg-on-secondary-container/10 group-active/navigation-bar-item:bg-on-secondary-container/10'
                        : 'group-hover/navigation-bar-item:bg-on-surface-variant/8 group-focus-visible/navigation-bar-item:bg-on-surface-variant/10 group-active/navigation-bar-item:bg-on-surface-variant/10',
                )}
            />
            <Ripple className={cn(shape, active ? 'text-on-secondary-container' : 'text-on-surface-variant')} />
            <span
                data-slot='navigation-bar-item-icon'
                className={cn(
                    'relative z-10 flex shrink-0 items-center justify-center transition-colors [&>:is(i,svg)]:size-6',
                    horizontal ? 'size-6' : 'h-8 w-14',
                    active ? 'text-on-secondary-container' : 'text-on-surface-variant',
                )}
            >
                {active && activeIcon ? activeIcon : icon}
                {badge && (
                    <span
                        className={cn(
                            'absolute flex',
                            horizontal
                                ? '-top-0.5 left-3 has-data-[size=sm]:top-0 has-data-[size=sm]:left-4.5'
                                : 'top-0.5 left-7 has-data-[size=sm]:top-1 has-data-[size=sm]:left-8.5',
                        )}
                    >
                        {badge}
                    </span>
                )}
            </span>
            <span
                data-slot='navigation-bar-item-label'
                className={cn(
                    'relative z-10 max-w-full truncate text-center transition-colors',
                    active && (horizontal ? 'text-on-secondary-container' : 'text-secondary'),
                )}
            >
                {child}
            </span>
        </>
    )

    return (
        <Comp
            data-slot='navigation-bar-item'
            data-active={active}
            aria-current={active ? 'page' : undefined}
            {...(asChild ? {} : { type: 'button' as const })}
            className={itemVariants({ layout, className })}
            {...props}
        >
            {asChild && React.isValidElement(children)
                ? React.cloneElement(children as React.ReactElement<React.PropsWithChildren>, {
                      children: Adornments((children as React.ReactElement<React.PropsWithChildren>).props.children),
                  })
                : Adornments(children)}
        </Comp>
    )
}

function NavigationBar({
    layout = 'vertical',
    className,
    children,
    ...props
}: React.ComponentProps<'nav'> & { layout?: NavigationBarLayout }) {
    const value = React.useMemo(() => ({ layout }), [layout])

    return (
        <NavigationBarContext.Provider value={value}>
            <nav
                data-slot='navigation-bar'
                data-layout={layout}
                className={cn('bg-surface-container pb-[env(safe-area-inset-bottom)]', className)}
                {...props}
            >
                <div className={cn('flex h-16 items-center justify-center py-1.5', layout === 'horizontal' ? 'mx-auto w-fit' : 'w-full')}>
                    {children}
                </div>
            </nav>
        </NavigationBarContext.Provider>
    )
}

export { NavigationBar, NavigationBarItem }

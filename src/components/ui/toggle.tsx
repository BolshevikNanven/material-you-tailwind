'use client'

import * as React from 'react'
import * as TogglePrimitive from '@radix-ui/react-toggle'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'
import { Ripple } from './ripple'

const toggleVariants = cva(
    [
        "group/toggle relative inline-flex shrink-0 cursor-pointer items-center justify-center text-sm font-medium whitespace-nowrap transition-all outline-none disabled:pointer-events-none disabled:bg-on-surface/10 disabled:text-on-surface/38 disabled:shadow-none [&_:is(i,svg)]:pointer-events-none [&_:is(i,svg)]:shrink-0 [&_:is(i,svg):not([class*='size-'])]:size-5",
        // A disabled toggle drops its selected colors too (standard has no container in any state).
        'disabled:data-[state=on]:text-on-surface/38 disabled:data-[state=on]:not-data-[variant=standard]:bg-on-surface/10',
        'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-secondary focus-visible:outline-solid',
        // Optional icon pair: `data-toggle-icon="off"` shows while unselected, `data-toggle-icon="on"` while selected.
        'data-[state=off]:[&_[data-toggle-icon=on]]:hidden data-[state=on]:[&_[data-toggle-icon=off]]:hidden',
    ],
    {
        variants: {
            variant: {
                default:
                    'bg-surface-container text-on-surface-variant data-[state=on]:bg-primary data-[state=on]:text-on-primary',
                tonal: 'bg-secondary-container text-on-secondary-container data-[state=on]:bg-secondary data-[state=on]:text-on-secondary',
                outline:
                    'border border-outline-variant bg-transparent text-on-surface-variant data-[state=on]:border-transparent data-[state=on]:bg-inverse-surface data-[state=on]:text-inverse-on-surface disabled:border-on-surface/12 disabled:bg-transparent',
                elevated: 'bg-surface-container-low text-primary data-[state=on]:bg-primary data-[state=on]:text-on-primary',
                standard:
                    'bg-transparent text-on-surface-variant data-[state=on]:text-primary disabled:bg-transparent',
            },
            size: {
                xs: 'h-8 gap-1 px-3',
                sm: 'h-10 gap-2 px-4',
                md: 'h-12 gap-2 px-4',
                lg: 'h-14 gap-2 px-6 [&_:is(i,svg):not([class*=size-])]:size-6',
            },
            square: {
                true: 'rounded-xl',
                false: '',
            },
            icon: {
                true: 'aspect-square px-0',
            },
        },
        compoundVariants: [
            {
                variant: 'elevated',
                size: 'xs',
                className: 'shadow-elevation-1',
            },
            {
                variant: 'elevated',
                size: 'sm',
                className: 'shadow-elevation-1',
            },
            {
                variant: 'elevated',
                size: 'md',
                className: 'shadow-elevation-1',
            },
            {
                variant: 'elevated',
                size: 'lg',
                className: 'shadow-elevation-2',
            },
            {
                square: true,
                size: 'lg',
                className: 'rounded-2xl',
            },
            {
                square: false,
                size: 'xs',
                className: 'rounded-[16px]',
            },
            {
                square: false,
                size: 'sm',
                className: 'rounded-[20px]',
            },
            {
                square: false,
                size: 'md',
                className: 'rounded-[24px]',
            },
            {
                square: false,
                size: 'lg',
                className: 'rounded-[28px]',
            },
        ],
        defaultVariants: {
            variant: 'default',
            size: 'md',
            square: false,
        },
    },
)

// State layers use the foreground of the current state, so selected toggles switch to the selected content color.
const layerVariants = cva('absolute inset-0 rounded-[inherit] transition-colors', {
    variants: {
        variant: {
            default:
                'group-hover/toggle:bg-on-surface-variant/8 group-focus-visible/toggle:bg-on-surface-variant/10 group-active/toggle:bg-on-surface-variant/10 group-data-[state=on]/toggle:group-hover/toggle:bg-on-primary/8 group-data-[state=on]/toggle:group-focus-visible/toggle:bg-on-primary/10 group-data-[state=on]/toggle:group-active/toggle:bg-on-primary/10',
            tonal: 'group-hover/toggle:bg-on-secondary-container/8 group-focus-visible/toggle:bg-on-secondary-container/10 group-active/toggle:bg-on-secondary-container/10 group-data-[state=on]/toggle:group-hover/toggle:bg-on-secondary/8 group-data-[state=on]/toggle:group-focus-visible/toggle:bg-on-secondary/10 group-data-[state=on]/toggle:group-active/toggle:bg-on-secondary/10',
            outline:
                'group-hover/toggle:bg-on-surface-variant/8 group-focus-visible/toggle:bg-on-surface-variant/10 group-active/toggle:bg-on-surface-variant/10 group-data-[state=on]/toggle:group-hover/toggle:bg-inverse-on-surface/8 group-data-[state=on]/toggle:group-focus-visible/toggle:bg-inverse-on-surface/10 group-data-[state=on]/toggle:group-active/toggle:bg-inverse-on-surface/10',
            elevated:
                'group-hover/toggle:bg-primary/8 group-focus-visible/toggle:bg-primary/10 group-active/toggle:bg-primary/10 group-data-[state=on]/toggle:group-hover/toggle:bg-on-primary/8 group-data-[state=on]/toggle:group-focus-visible/toggle:bg-on-primary/10 group-data-[state=on]/toggle:group-active/toggle:bg-on-primary/10',
            standard:
                'group-hover/toggle:bg-on-surface-variant/8 group-focus-visible/toggle:bg-on-surface-variant/10 group-active/toggle:bg-on-surface-variant/10 group-data-[state=on]/toggle:group-hover/toggle:bg-primary/8 group-data-[state=on]/toggle:group-focus-visible/toggle:bg-primary/10 group-data-[state=on]/toggle:group-active/toggle:bg-primary/10',
        },
    },
    defaultVariants: {
        variant: 'default',
    },
})

function Toggle({
    className,
    variant,
    square,
    icon,
    size,
    children,
    ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> & VariantProps<typeof toggleVariants>) {
    return (
        <TogglePrimitive.Root
            data-slot='toggle'
            data-variant={variant ?? 'default'}
            data-square={!!square}
            data-icon={!!icon}
            data-size={size ?? 'md'}
            className={cn(toggleVariants({ variant, size, icon, square, className }))}
            {...props}
        >
            <div data-slot='toggle-layer' className={cn(layerVariants({ variant }))} />
            <Ripple />
            {children}
        </TogglePrimitive.Root>
    )
}

export { Toggle }

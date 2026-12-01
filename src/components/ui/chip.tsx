'use client'

import { cn } from '@/lib/utils'
import { cva, VariantProps } from 'class-variance-authority'
import React from 'react'
import { Ripple } from './ripple'
import { Slot } from '@radix-ui/react-slot'

// Material Symbols (Apache License 2.0), inlined so the component needs no icon package.
function CheckIcon(props: React.ComponentProps<'svg'>) {
    return (
        <svg width='1em' height='1em' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' {...props}>
            <path d='m9.55 15.15l8.475-8.475q.3-.3.7-.3t.7.3t.3.713t-.3.712l-9.175 9.2q-.3.3-.7.3t-.7-.3L4.55 13q-.3-.3-.288-.712t.313-.713t.713-.3t.712.3z' />
        </svg>
    )
}

function CloseIcon(props: React.ComponentProps<'svg'>) {
    return (
        <svg width='1em' height='1em' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' {...props}>
            <path d='m12 13.4l-4.9 4.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7l4.9-4.9l-4.9-4.9q-.275-.275-.275-.7t.275-.7t.7-.275t.7.275l4.9 4.9l4.9-4.9q.275-.275.7-.275t.7.275t.275.7t-.275.7L13.4 12l4.9 4.9q.275.275.275.7t-.275.7t-.7.275t-.7-.275z' />
        </svg>
    )
}

const assitVariants = cva(
    'group/chip relative inline-flex h-8 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 text-sm text-on-surface *:data-[slot=avatar]:size-6 [&>:is(i,svg)]:size-4.5 [&>:is(i,svg)]:text-primary',
    {
        variants: {
            variant: {
                assist: '',
                filter: '',
                input: '',
                suggestion: '',
            },
            elevated: {
                false: 'border border-outline-variant',
                true: 'bg-surface-container-low shadow-elevation-1',
            },
            selected: {
                true: 'bg-secondary-container text-on-secondary-container',
            },
        },
        defaultVariants: {
            variant: 'assist',
            elevated: false,
            selected: false,
        },
    },
)
function Chip({
    variant,
    elevated,
    selected,
    leadingIcon,
    trailingIcon,
    className,
    asChild,
    children,
    ...props
}: React.ComponentProps<'span'> &
    VariantProps<typeof assitVariants> & { leadingIcon?: React.ReactNode; trailingIcon?: React.ReactNode; asChild?: boolean }) {
    variant = variant || 'assist'

    const startIcon = leadingIcon ? leadingIcon : selected ? <CheckIcon /> : null
    const endIcon = trailingIcon ? trailingIcon : variant === 'input' ? <CloseIcon /> : null

    const Comp = asChild ? Slot : 'span'

    const Adornments = (
        <>
            <span
                className={cn(
                    'absolute inset-0 rounded-[inherit] transition-all',
                    selected
                        ? 'group-hover/chip:bg-on-secondary-container/8 group-active/chip:bg-on-secondary-container/10'
                        : 'group-hover/chip:bg-on-surface/8 group-active/chip:bg-on-surface-variant/10',
                )}
            />
            <Ripple />
        </>
    )

    return (
        <Comp
            data-slot={`${variant}-chip`}
            className={cn(
                assitVariants({ variant, elevated, selected, className }),
                startIcon && 'pl-2',
                endIcon && 'pr-2',
                className,
            )}
            {...props}
        >
            {asChild && React.isValidElement(children) ? (
                React.cloneElement(children as React.ReactElement<React.PropsWithChildren>, {
                    children: (
                        <>
                            {Adornments}
                            {startIcon}
                            {(children as React.ReactElement<React.PropsWithChildren>).props.children}
                            {endIcon}
                        </>
                    ),
                })
            ) : (
                <>
                    {Adornments}
                    {startIcon}
                    {children}
                    {endIcon}
                </>
            )}
        </Comp>
    )
}

export { Chip }

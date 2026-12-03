import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'
import { Ripple } from './ripple'

const buttonVariants = cva(
    [
        "group/button relative inline-flex shrink-0 cursor-pointer items-center justify-center text-sm font-medium whitespace-nowrap transition-all outline-none disabled:pointer-events-none disabled:bg-on-surface/10 disabled:text-on-surface/38 disabled:shadow-none [&_:is(i,svg)]:pointer-events-none [&_:is(i,svg)]:shrink-0 [&_:is(i,svg):not([class*='size-'])]:size-5",
        'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-secondary focus-visible:outline-solid',
    ],
    {
        variants: {
            variant: {
                default: 'bg-primary text-on-primary',
                tonal: 'bg-secondary-container text-on-secondary-container',
                outline:
                    'border border-outline-variant bg-transparent text-on-surface-variant disabled:border-on-surface/12 disabled:bg-transparent',
                elevated: 'bg-surface-container-low text-primary',
                text: 'bg-transparent text-primary disabled:bg-transparent',
                standard: 'bg-transparent text-on-surface-variant disabled:bg-transparent',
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
            icon: false,
        },
    },
)

const layerVariants = cva('absolute inset-0 rounded-[inherit] transition-colors', {
    variants: {
        variant: {
            default: 'group-hover/button:bg-on-primary/8 group-focus-visible/button:bg-on-primary/10 group-active/button:bg-on-primary/10',
            tonal: 'group-hover/button:bg-on-secondary-container/8 group-focus-visible/button:bg-on-secondary-container/10 group-active/button:bg-on-secondary-container/10',
            outline: 'group-hover/button:bg-on-surface-variant/8 group-focus-visible/button:bg-on-surface-variant/10 group-active/button:bg-on-surface-variant/10',
            elevated: 'group-hover/button:bg-primary/8 group-focus-visible/button:bg-primary/10 group-active/button:bg-primary/10',
            text: 'group-hover/button:bg-primary/8 group-focus-visible/button:bg-primary/10 group-active/button:bg-primary/10',
            standard: 'group-hover/button:bg-on-surface-variant/8 group-focus-visible/button:bg-on-surface-variant/10 group-active/button:bg-on-surface-variant/10',
        },
    },
    defaultVariants: {
        variant: 'default',
    },
})

function Button({
    className,
    variant = 'default',
    size = 'md',
    square = false,
    icon = false,
    asChild = false,
    children,
    ...props
}: React.ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
    const Comp = asChild ? Slot : 'button'

    const Adornments = (
        <>
            <div data-slot='button-layer' className={cn(layerVariants({ variant }))} />
            <Ripple />
        </>
    )

    return (
        <Comp
            data-slot='button'
            data-variant={variant}
            data-square={!!square}
            data-icon={!!icon}
            data-size={size}
            className={cn(buttonVariants({ variant, size, square, icon, className }))}
            {...props}
        >
            {asChild && React.isValidElement(children) ? (
                React.cloneElement(children as React.ReactElement<React.PropsWithChildren>, {
                    children: (
                        <>
                            {(children as React.ReactElement<React.PropsWithChildren>).props.children}
                            {Adornments}
                        </>
                    ),
                })
            ) : (
                <>
                    {children}
                    {Adornments}
                </>
            )}
        </Comp>
    )
}

export { Button }

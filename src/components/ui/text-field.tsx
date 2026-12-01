'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const containerVariants = cva(
    'group/field relative flex h-14 w-full items-center gap-1 p-px transition-shadow disabled:cursor-not-allowed disabled:opacity-50',
    {
        variants: {
            variant: {
                filled: 'rounded-t-sm bg-surface-container-highest [box-shadow:inset_0_-1px_0_0_theme(colors.outline)] transition-colors focus-within:[box-shadow:inset_0_-2px_0_0_theme(colors.primary)]',
                // The border is drawn by the notched <fieldset> below, so the floating label
                // never needs a background and works on any surface.
                outlined: 'rounded-sm bg-transparent',
            },
            error: {
                true: '',
            },
        },
        compoundVariants: [
            {
                variant: 'filled',
                error: true,
                className:
                    '[box-shadow:inset_0_-2px_0_0_theme(colors.error)] focus-within:[box-shadow:inset_0_-2px_0_0_theme(colors.error)]',
            },
        ],
        defaultVariants: {
            variant: 'outlined',
            error: false,
        },
    },
)

// Notched outline: a <fieldset> whose <legend> carries an invisible copy of the label.
// When the label floats the legend widens, cutting a gap in the top border behind it.
// The legend is 16px tall and the browser centres the top border on it, so the
// fieldset is shifted up by (16 - borderWidth) / 2 to keep the border on the container edge.
const outlineVariants = cva(
    [
        'pointer-events-none absolute inset-x-0 -top-[7.5px] bottom-0 m-0 min-w-0 rounded-sm border border-outline px-3 text-left transition-colors',
        'group-focus-within/field:-top-[7px] group-focus-within/field:border-2 group-focus-within/field:border-primary group-focus-within/field:px-[11px]',
    ],
    {
        variants: {
            error: {
                true: 'border-error group-focus-within/field:border-error',
            },
        },
        defaultVariants: {
            error: false,
        },
    },
)

const legendVariants = cva(
    'invisible float-none block h-4 w-auto max-w-[0.01px] overflow-hidden p-0 text-xs whitespace-nowrap transition-[max-width] duration-50 ease-out',
    {
        variants: {
            notched: {
                true: 'group-focus-within/field:max-w-full group-focus-within/field:delay-50 group-focus-within/field:duration-100 group-has-[input:not(:placeholder-shown)]/field:max-w-full group-has-[input:not(:placeholder-shown)]/field:delay-50 group-has-[input:not(:placeholder-shown)]/field:duration-100',
                false: '',
            },
        },
        defaultVariants: {
            notched: false,
        },
    },
)

const inputVariants = cva('peer flex h-full w-full items-center focus:outline-none focus:placeholder:text-on-surface-variant', {
    variants: {
        variant: {
            filled: 'pt-4',
            outlined: '',
        },
    },
    defaultVariants: {
        variant: 'outlined',
    },
})

const labelVariants = cva(
    // Float only with translate + scale (16px → 12px = 0.75) so the animation stays on the
    // compositor. Animating font-size/height re-lays out the text every frame and its
    // pixel-snapped baseline visibly jitters at the slow end of the easing.
    'pointer-events-none absolute top-0 left-0 flex h-full w-fit origin-left items-center truncate text-on-surface-variant transition-[translate,scale,color] duration-200 ease-out select-none peer-focus:text-primary',
    {
        variants: {
            variant: {
                filled: [
                    'peer-focus:-translate-y-3 peer-focus:scale-75',
                    'peer-[:not(:placeholder-shown)]:-translate-y-3 peer-[:not(:placeholder-shown)]:scale-75',
                ],
                // Move the label's centre (27px, half of the 54px inner box) onto the top border.
                outlined: [
                    'peer-focus:-translate-y-[27px] peer-focus:scale-75',
                    'peer-[:not(:placeholder-shown)]:-translate-y-[27px] peer-[:not(:placeholder-shown)]:scale-75',
                ],
            },
            error: {
                true: 'text-error peer-focus:text-error',
            },
        },
        defaultVariants: {
            variant: 'outlined',
        },
    },
)

type TextFieldProps = React.ComponentProps<'input'> &
    VariantProps<typeof containerVariants> & {
        label?: string
        helperText?: string
        startIcon?: React.ReactNode
        endIcon?: React.ReactNode
    }

const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
    (
        { className, variant = 'outlined', type, label, helperText, error, startIcon, endIcon, placeholder, id, ...props },
        ref,
    ) => {
        const generatedId = React.useId()
        const inputId = id || generatedId
        const isError = error

        placeholder = placeholder || ' '

        return (
            <div data-slot='input-container' className={cn('flex flex-col gap-1.5', className)}>
                <div className={cn(containerVariants({ variant, error: isError }))}>
                    {variant === 'outlined' && (
                        <fieldset aria-hidden className={cn(outlineVariants({ error: isError }))}>
                            <legend className={legendVariants({ notched: !!label })}>
                                {label && <span className='inline-block px-1'>{label}</span>}
                            </legend>
                        </fieldset>
                    )}
                    {startIcon && (
                        <div className='flex h-12 w-12 shrink-0 items-center justify-center text-on-surface-variant [&_:is(i,svg):not([class*=size-])]:size-5'>
                            {startIcon}
                        </div>
                    )}

                    <div className='relative h-full w-full'>
                        <input
                            id={inputId}
                            type={type}
                            className={cn(
                                inputVariants({ variant }),
                                label && 'placeholder:text-transparent',
                                !startIcon && 'pl-4',
                                !endIcon && 'pr-4',
                            )}
                            placeholder={placeholder}
                            ref={ref}
                            {...props}
                        />
                        {label && (
                            <label
                                htmlFor={inputId}
                                className={cn(
                                    labelVariants({ variant, error: isError }),
                                    startIcon &&
                                        variant === 'outlined' &&
                                        'peer-focus:-translate-x-9 peer-[:not(:placeholder-shown)]:-translate-x-9',
                                    !startIcon && 'translate-x-4',
                                )}
                            >
                                {label}
                            </label>
                        )}
                    </div>

                    {endIcon && (
                        <div className='flex h-12 w-12 shrink-0 items-center justify-center text-on-surface-variant [&_:is(i,svg):not([class*=size-])]:size-5'>
                            {endIcon}
                        </div>
                    )}
                </div>
                {helperText && (
                    <p className={cn('px-4 text-xs', isError ? 'text-error' : 'text-on-surface-variant')}>{helperText}</p>
                )}
            </div>
        )
    },
)
TextField.displayName = 'TextField'

export { TextField }

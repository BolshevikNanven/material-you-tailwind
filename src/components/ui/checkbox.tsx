'use client'

import * as React from 'react'
import * as CheckboxPrimitive from '@radix-ui/react-checkbox'

import { cn } from '@/lib/utils'
import { Ripple } from './ripple'

// Material Symbols (Apache License 2.0), inlined so the component needs no icon package.
function CheckIcon(props: React.ComponentProps<'svg'>) {
    return (
        <svg width='1em' height='1em' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' {...props}>
            <path d='m9.55 15.15l8.475-8.475q.3-.3.7-.3t.7.3t.3.713t-.3.712l-9.175 9.2q-.3.3-.7.3t-.7-.3L4.55 13q-.3-.3-.288-.712t.313-.713t.713-.3t.712.3z' />
        </svg>
    )
}

function RemoveIcon(props: React.ComponentProps<'svg'>) {
    return (
        <svg width='1em' height='1em' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' {...props}>
            <path d='M6 13q-.425 0-.712-.288T5 12t.288-.712T6 11h12q.425 0 .713.288T19 12t-.288.713T18 13z' />
        </svg>
    )
}

function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
    return (
        <CheckboxPrimitive.Root
            data-slot='checkbox'
            className={cn(
                'group/checkbox relative flex size-4.5 shrink-0 cursor-pointer items-center justify-center rounded-xs border-2 border-on-surface-variant transition-colors outline-none',
                'data-[state=checked]:border-transparent data-[state=checked]:bg-primary data-[state=indeterminate]:border-transparent data-[state=indeterminate]:bg-primary',
                'disabled:cursor-not-allowed disabled:border-on-surface/38 disabled:data-[state=checked]:border-transparent disabled:data-[state=checked]:bg-on-surface/38 disabled:data-[state=indeterminate]:border-transparent disabled:data-[state=indeterminate]:bg-on-surface/38',
                className,
            )}
            {...props}
        >
            <span className='absolute top-1/2 left-1/2 block size-10 -translate-x-1/2 -translate-y-1/2 rounded-full text-on-surface transition-colors group-hover/checkbox:bg-on-surface/8 group-focus-visible/checkbox:bg-on-surface/10 group-active/checkbox:bg-on-surface/10 group-disabled/checkbox:hidden'>
                <Ripple />
            </span>
            <CheckboxPrimitive.Indicator
                data-slot='checkbox-indicator'
                className='relative grid place-content-center text-[18px] text-on-primary group-disabled/checkbox:text-surface'
            >
                <CheckIcon className='group-data-[state=indeterminate]/checkbox:hidden' />
                <RemoveIcon className='hidden group-data-[state=indeterminate]/checkbox:block' />
            </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
    )
}

export { Checkbox }

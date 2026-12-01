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

function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
    return (
        <CheckboxPrimitive.Root
            data-slot='checkbox'
            className={cn(
                'group/checkbox relative flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-xs border-2 border-on-surface-variant transition-all outline-none hover:bg-primary/8 active:bg-primary/10 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-0 data-[state=checked]:border-primary',
                className,
            )}
            {...props}
        >
            <span className='absolute top-1/2 left-1/2 block h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors group-hover/checkbox:bg-on-surface/8 group-active/checkbox:bg-on-surface/10'>
                <Ripple />
            </span>
            <CheckboxPrimitive.Indicator
                data-slot='checkbox-indicator'
                className='grid size-4 place-content-center rounded-xs bg-primary text-current transition-none'
            >
                <CheckIcon className='text-on-primary' />
            </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
    )
}

export { Checkbox }

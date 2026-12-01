'use client'

import * as React from 'react'
import * as SwitchPrimitive from '@radix-ui/react-switch'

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

function CloseIcon(props: React.ComponentProps<'svg'>) {
    return (
        <svg width='1em' height='1em' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' {...props}>
            <path d='m12 13.4l-4.9 4.9q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7l4.9-4.9l-4.9-4.9q-.275-.275-.275-.7t.275-.7t.7-.275t.7.275l4.9 4.9l4.9-4.9q.275-.275.7-.275t.7.275t.275.7t-.275.7L13.4 12l4.9 4.9q.275.275.275.7t-.275.7t-.7.275t-.7-.275z' />
        </svg>
    )
}

type SwitchProps = React.ComponentProps<typeof SwitchPrimitive.Root> & {
    icon?: boolean
}

function Switch({ className, icon = false, disabled, ...props }: SwitchProps) {
    return (
        <SwitchPrimitive.Root
            data-slot='switch'
            className={cn(
                [
                    'peer group/switch relative inline-flex h-8 w-13 shrink-0 cursor-pointer items-center rounded-full border-2',
                    'transition-colors outline-none',
                    'disabled:pointer-events-none disabled:cursor-not-allowed',
                ],
                [
                    'data-[state=checked]:border-transparent',
                    'data-[state=checked]:bg-primary',
                    'disabled:data-[state=checked]:bg-on-surface/10',
                ],
                [
                    'data-[state=unchecked]:border-outline',
                    'data-[state=unchecked]:bg-surface-container-highest',
                    'disabled:data-[state=unchecked]:border-on-surface/12',
                ],
                className,
            )}
            disabled={disabled}
            {...props}
        >
            <span
                data-slot='switch-state-layer'
                className={cn(
                    [
                        'absolute top-1/2 -left-1.5 z-0 grid size-10 -translate-y-1/2 place-items-center rounded-full',
                        'text-on-surface transition-[left,background-color,color] duration-200 ease-out',
                        'group-disabled/switch:hidden',
                    ],
                    [
                        'group-data-[state=checked]/switch:left-3.5',
                        'group-data-[state=checked]/switch:text-primary',
                        'group-data-[state=checked]/switch:group-hover/switch:bg-primary/8',
                        'group-data-[state=checked]/switch:group-focus-visible/switch:bg-primary/10',
                        'group-data-[state=checked]/switch:group-active/switch:bg-primary/10',
                    ],
                    [
                        'group-data-[state=unchecked]/switch:group-hover/switch:bg-on-surface/8',
                        'group-data-[state=unchecked]/switch:group-focus-visible/switch:bg-on-surface/10',
                        'group-data-[state=unchecked]/switch:group-active/switch:bg-on-surface/10',
                    ],
                )}
            >
                <Ripple opacity={0.12} />
            </span>
            <SwitchPrimitive.Thumb
                data-slot='switch-thumb'
                className={cn(
                    [
                        icon ? 'left-0.5 size-6':'left-1.5 size-4',
                        'pointer-events-none absolute top-1/2 z-10 grid -translate-y-1/2 place-items-center rounded-full',
                        'bg-outline text-surface-container-highest',
                        'transition-[left,width,height,background-color,color] duration-200 ease-out',
                    ],
                    [
                        'data-[state=checked]:left-5.5',
                        'data-[state=checked]:size-6',
                        'data-[state=checked]:bg-on-primary',
                        'data-[state=checked]:text-primary',
                        'data-[state=checked]:group-hover/switch:bg-primary-container',
                        'data-[state=checked]:group-focus-visible/switch:bg-primary-container',
                        'data-[state=checked]:group-active/switch:left-[20px]',
                        'data-[state=checked]:group-active/switch:size-7',
                        'data-[state=checked]:group-active/switch:bg-primary-container',
                        'data-[state=checked]:group-disabled/switch:bg-surface',
                        'data-[state=checked]:group-disabled/switch:text-on-surface/38',
                    ],
                    [
                        'data-[state=unchecked]:group-hover/switch:bg-on-surface-variant',
                        'data-[state=unchecked]:group-focus-visible/switch:bg-on-surface-variant',
                        'data-[state=unchecked]:group-active/switch:left-0',
                        'data-[state=unchecked]:group-active/switch:size-7',
                        'data-[state=unchecked]:group-active/switch:bg-on-surface-variant',
                        'data-[state=unchecked]:group-disabled/switch:bg-on-surface/38',
                        'data-[state=unchecked]:group-disabled/switch:text-surface-container-highest',
                    ],
                )}
            >
                {icon && (
                    <>
                        <CheckIcon
                            className={cn(
                                ['hidden size-4'],
                                'group-data-[state=checked]/switch:block',
                            )}
                        />
                        <CloseIcon
                            className={cn(
                                ['hidden size-4'],
                                'group-data-[state=unchecked]/switch:block',
                            )}
                        />
                    </>
                )}
            </SwitchPrimitive.Thumb>
        </SwitchPrimitive.Root>
    )
}

export { Switch }

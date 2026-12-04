'use client'

import * as React from 'react'
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'

import { cn } from '@/lib/utils'
import { Ripple } from './ripple'

// MotionScheme.expressive() fastSpatialSpec (damping 0.6, stiffness 800) sampled into `linear()` over 400ms,
// the spring Compose's RadioButton uses to grow its dot.
const SPRING_EASING =
    'linear(0,0.054,0.185,0.352,0.527,0.69,0.827,0.934,1.011,1.06,1.086,1.095,1.091,1.079,1.063,1.047,1.031,1.018,1.007,1,0.995,0.992,0.991,0.991,0.992,0.994,0.995,0.997,0.998,0.999,1,1,1)'

function RadioGroup({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
    return <RadioGroupPrimitive.Root data-slot='radio-group' className={cn('grid gap-3', className)} {...props} />
}

function RadioGroupItem({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
    return (
        <RadioGroupPrimitive.Item
            data-slot='radio-group-item'
            className={cn(
                'group/radio-item relative size-5 shrink-0 cursor-pointer rounded-full border-2 border-on-surface-variant transition-colors duration-150 outline-none',
                'hover:border-on-surface focus-visible:border-on-surface active:border-on-surface data-[state=checked]:border-primary',
                'disabled:cursor-not-allowed disabled:border-on-surface/38 disabled:transition-none disabled:data-[state=checked]:border-on-surface/38',
                className,
            )}
            {...props}
        >
            <span className='absolute top-1/2 left-1/2 block size-10 -translate-x-1/2 -translate-y-1/2 rounded-full text-on-surface transition-colors group-hover/radio-item:bg-on-surface/8 group-focus-visible/radio-item:bg-on-surface/10 group-active/radio-item:bg-on-surface/10 group-disabled/radio-item:hidden'>
                <Ripple />
            </span>
            <RadioGroupPrimitive.Indicator
                forceMount
                data-slot='radio-group-indicator'
                className='absolute inset-0 grid place-items-center'
            >
                <span
                    className={cn(
                        'block size-2.5 scale-0 rounded-full bg-primary motion-reduce:transition-none',
                        // Grow on the spring; shrink without overshoot so the dot never inverts past zero.
                        'transition-[scale,background-color] duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
                        'group-data-[state=checked]/radio-item:scale-100 group-data-[state=checked]/radio-item:duration-400 group-data-[state=checked]/radio-item:ease-(--radio-spring)',
                        'group-disabled/radio-item:bg-on-surface/38 group-disabled/radio-item:transition-none',
                    )}
                    style={{ '--radio-spring': SPRING_EASING } as React.CSSProperties}
                />
            </RadioGroupPrimitive.Indicator>
        </RadioGroupPrimitive.Item>
    )
}

export { RadioGroup, RadioGroupItem }

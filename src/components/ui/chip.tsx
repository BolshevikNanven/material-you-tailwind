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

// Values follow the official M3 chip tokens (AndroidX Compose material3 `*ChipTokens`).
// The container is 32px tall, corner-small and uses the label-large type scale.
const chipVariants = cva(
    [
        'relative inline-flex h-8 shrink-0 items-center gap-2 rounded-lg text-sm font-medium whitespace-nowrap transition-[background-color,border-color,box-shadow] outline-none select-none',
        'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-secondary focus-visible:outline-solid',
        'data-disabled:pointer-events-none data-disabled:text-on-surface/38 data-disabled:shadow-none',
        '[&>:is(i,svg)]:size-4.5 [&>:is(i,svg)]:shrink-0',
    ],
    {
        variants: {
            variant: {
                assist: 'text-on-surface',
                filter: 'text-on-surface-variant',
                input: 'text-on-surface-variant',
                suggestion: 'text-on-surface-variant',
            },
            elevated: {
                false: 'border border-outline-variant data-disabled:border-on-surface/12',
                true: 'bg-surface-container-low shadow-elevation-1 hover:shadow-elevation-2 data-disabled:bg-on-surface/12',
            },
            selected: {
                true: 'border-transparent bg-secondary-container text-on-secondary-container data-disabled:border-transparent data-disabled:bg-on-surface/12',
                false: '',
            },
        },
        compoundVariants: [
            // The outline darkens on keyboard focus.
            { elevated: false, selected: false, variant: 'assist', className: 'focus-visible:border-on-surface' },
            {
                elevated: false,
                selected: false,
                variant: ['filter', 'input', 'suggestion'],
                className: 'focus-visible:border-on-surface-variant',
            },
            // A flat selected filter chip lifts to level 1 on hover.
            { elevated: false, selected: true, variant: 'filter', className: 'hover:shadow-elevation-1' },
        ],
        defaultVariants: {
            variant: 'assist',
            elevated: false,
            selected: false,
        },
    },
)

const stateLayerColor = {
    assist: 'group-hover/chip:bg-on-surface/8 group-focus-visible/chip:bg-on-surface/10 group-active/chip:bg-on-surface/10',
    unselected:
        'group-hover/chip:bg-on-surface-variant/8 group-focus-visible/chip:bg-on-surface-variant/10 group-active/chip:bg-on-surface-variant/10',
    selected:
        'group-hover/chip:bg-on-secondary-container/8 group-focus-visible/chip:bg-on-secondary-container/10 group-active/chip:bg-on-secondary-container/10',
}

type ChipProps = Omit<React.ComponentProps<'button'>, 'children'> &
    VariantProps<typeof chipVariants> & {
        children?: React.ReactNode
        leadingIcon?: React.ReactNode
        trailingIcon?: React.ReactNode
        /** Input chips only: shown in place of the leading icon, clipped to a circle. */
        avatar?: React.ReactNode
        /** Input chips only: renders a separate remove button as the trailing icon. */
        onRemove?: () => void
        /** Accessible name of the remove button. */
        removeLabel?: string
        asChild?: boolean
    }

function Chip({
    variant,
    elevated,
    selected,
    leadingIcon,
    trailingIcon,
    avatar,
    onRemove,
    removeLabel = 'Remove',
    disabled,
    className,
    asChild,
    children,
    ...props
}: ChipProps) {
    variant = variant || 'assist'
    selected = !!selected
    // Input chips have no elevated style.
    elevated = variant === 'input' ? false : !!elevated

    const removable = variant === 'input' && !!onRemove
    const showAvatar = variant === 'input' && !!avatar

    const leadingColor = selected
        ? variant === 'input'
            ? 'text-primary'
            : 'text-on-secondary-container'
        : variant === 'input'
          ? 'text-on-surface-variant group-hover/chip:text-primary group-focus-visible/chip:text-primary group-active/chip:text-primary'
          : 'text-primary'
    const trailingColor = selected ? 'text-on-secondary-container' : 'text-on-surface-variant'

    const leadingContent = showAvatar
        ? avatar
        : (leadingIcon ?? (variant === 'filter' && selected ? <CheckIcon /> : null))
    const trailingContent = removable ? null : (trailingIcon ?? null)

    const leading = leadingContent ? (
        <span
            data-slot={showAvatar ? 'chip-avatar' : 'chip-leading-icon'}
            className={cn(
                'relative flex shrink-0 items-center justify-center',
                showAvatar
                    ? 'size-6 overflow-hidden rounded-full *:size-full group-data-disabled/chip:opacity-38'
                    : cn('size-4.5 text-[18px] *:size-4.5', leadingColor, 'group-data-disabled/chip:text-on-surface/38'),
            )}
        >
            {leadingContent}
        </span>
    ) : null

    const trailing = trailingContent ? (
        <span
            data-slot='chip-trailing-icon'
            className={cn(
                'relative flex size-4.5 shrink-0 items-center justify-center text-[18px] *:size-4.5',
                trailingColor,
                'group-data-disabled/chip:text-on-surface/38',
            )}
        >
            {trailingContent}
        </span>
    ) : null

    const hasTrailing = !!trailing || removable
    const padding =
        variant === 'input'
            ? cn(showAvatar ? 'pl-1' : leading ? 'pl-2' : 'pl-3', hasTrailing ? 'pr-2' : 'pr-3')
            : cn(leading ? 'pl-2' : 'pl-4', hasTrailing ? 'pr-2' : 'pr-4')

    // The overlay holds the state layer and ripple. On outlined chips it extends over the
    // 1px border so the whole container is tinted (otherwise the border shows as a ring).
    const stateLayer = (
        <span
            aria-hidden='true'
            className={cn('absolute rounded-[inherit] group-data-disabled/chip:hidden', elevated ? 'inset-0' : '-inset-px')}
        >
            <span
                className={cn(
                    'pointer-events-none absolute inset-0 rounded-[inherit] transition-colors',
                    selected ? stateLayerColor.selected : variant === 'assist' ? stateLayerColor.assist : stateLayerColor.unselected,
                )}
            />
            <Ripple disabled={!!disabled} />
        </span>
    )

    const Comp = asChild ? Slot : 'button'
    const actionProps = {
        type: asChild ? undefined : ('button' as const),
        disabled,
        'aria-disabled': asChild && disabled ? true : undefined,
        'aria-pressed': variant === 'filter' ? selected : undefined,
        ...props,
    }

    const renderContent = (content: React.ReactNode, layer: React.ReactNode) =>
        asChild && React.isValidElement(children) ? (
            React.cloneElement(children as React.ReactElement<React.PropsWithChildren>, {
                children: (
                    <>
                        {layer}
                        {leading}
                        {(children as React.ReactElement<React.PropsWithChildren>).props.children}
                        {content}
                    </>
                ),
            })
        ) : (
            <>
                {layer}
                {leading}
                {children}
                {content}
            </>
        )

    const containerClassName = cn(chipVariants({ variant, elevated, selected }), padding)

    if (!removable) {
        return (
            <Comp
                data-slot={`${variant}-chip`}
                data-disabled={disabled ? '' : undefined}
                className={cn('group/chip cursor-pointer', containerClassName, className)}
                {...actionProps}
            >
                {renderContent(trailing, stateLayer)}
            </Comp>
        )
    }

    // Removable input chip: the chip body and the remove button are two sibling buttons
    // (a button cannot contain another button). The body's state layer overlay covers
    // the whole container, so clicking anywhere on it activates the body; the remove button sits above them.
    return (
        <span
            data-slot='input-chip'
            data-disabled={disabled ? '' : undefined}
            className={cn(
                containerClassName,
                'has-[[data-slot=chip-action]:focus-visible]:outline-3 has-[[data-slot=chip-action]:focus-visible]:outline-offset-2 has-[[data-slot=chip-action]:focus-visible]:outline-secondary has-[[data-slot=chip-action]:focus-visible]:outline-solid',
                !selected && 'has-[[data-slot=chip-action]:focus-visible]:border-on-surface-variant',
                className,
            )}
        >
            <Comp
                data-slot='chip-action'
                data-disabled={disabled ? '' : undefined}
                className='group/chip inline-flex cursor-pointer items-center gap-2 rounded-[inherit] outline-none disabled:cursor-default'
                {...actionProps}
            >
                {renderContent(null, stateLayer)}
            </Comp>
            <button
                type='button'
                data-slot='chip-remove'
                aria-label={removeLabel}
                disabled={disabled}
                onClick={onRemove}
                className={cn(
                    'group/remove relative z-10 flex size-4.5 shrink-0 cursor-pointer items-center justify-center rounded-full text-[18px] outline-none',
                    trailingColor,
                    'disabled:cursor-default disabled:text-on-surface/38',
                    // Circular state layer / focus ring around the icon.
                    'after:absolute after:-inset-1.5 after:rounded-full after:transition-colors hover:after:bg-current/8 focus-visible:after:bg-current/10 focus-visible:after:outline-3 focus-visible:after:outline-secondary focus-visible:after:outline-solid active:after:bg-current/10 disabled:after:hidden',
                )}
            >
                {trailingIcon ?? <CloseIcon />}
            </button>
        </span>
    )
}

export { Chip, chipVariants }

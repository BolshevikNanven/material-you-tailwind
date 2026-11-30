'use client'

import { useState } from 'react'
import { ButtonGroup } from '@/components/ui/button-group'
import { Toggle } from '@/components/ui/toggle'

const formats = [
    { value: 'bold', label: 'Bold', icon: 'icon-[material-symbols--format-bold-rounded]' },
    { value: 'italic', label: 'Italic', icon: 'icon-[material-symbols--format-italic-rounded]' },
    { value: 'underline', label: 'Underline', icon: 'icon-[material-symbols--format-underlined-rounded]' },
    { value: 'strikethrough', label: 'Strikethrough', icon: 'icon-[material-symbols--format-strikethrough-rounded]' },
]

export function ButtonGroupMultiSelectDemo() {
    const [active, setActive] = useState<string[]>(['bold'])

    return (
        <ButtonGroup variant='connected' aria-label='Text formatting'>
            {formats.map(f => (
                <Toggle
                    key={f.value}
                    variant='tonal'
                    icon
                    aria-label={f.label}
                    pressed={active.includes(f.value)}
                    onPressedChange={on => setActive(prev => (on ? [...prev, f.value] : prev.filter(v => v !== f.value)))}
                >
                    <i className={f.icon} />
                </Toggle>
            ))}
        </ButtonGroup>
    )
}

'use client'

import { useState } from 'react'
import { ButtonGroup } from '@/components/ui/button-group'
import { Toggle } from '@/components/ui/toggle'

const alignments = [
    { value: 'left', label: 'Align left', icon: 'icon-[material-symbols--format-align-left-rounded]' },
    { value: 'center', label: 'Align center', icon: 'icon-[material-symbols--format-align-center-rounded]' },
    { value: 'right', label: 'Align right', icon: 'icon-[material-symbols--format-align-right-rounded]' },
    { value: 'justify', label: 'Justify', icon: 'icon-[material-symbols--format-align-justify-rounded]' },
]

export function ButtonGroupIconDemo() {
    const [align, setAlign] = useState('left')

    return (
        <ButtonGroup aria-label='Text alignment'>
            {alignments.map(a => (
                <Toggle
                    key={a.value}
                    size='sm'
                    variant='tonal'
                    icon
                    aria-label={a.label}
                    pressed={align === a.value}
                    onPressedChange={() => setAlign(a.value)}
                >
                    <i className={a.icon} />
                </Toggle>
            ))}
        </ButtonGroup>
    )
}

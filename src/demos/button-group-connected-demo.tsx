'use client'

import { useState } from 'react'
import { ButtonGroup } from '@/components/ui/button-group'
import { Toggle } from '@/components/ui/toggle'

const ranges = ['Day', 'Week', 'Month', 'Year']

export function ButtonGroupConnectedDemo() {
    const [range, setRange] = useState('Week')

    return (
        <ButtonGroup variant='connected' aria-label='Time range'>
            {ranges.map(r => (
                <Toggle key={r} variant='tonal' pressed={range === r} onPressedChange={() => setRange(r)}>
                    {r}
                </Toggle>
            ))}
        </ButtonGroup>
    )
}

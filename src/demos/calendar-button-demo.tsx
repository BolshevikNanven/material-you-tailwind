'use client'

import * as React from 'react'

import { Button } from '@/components/ui/button'
import {
    Calendar,
    CalendarCancel,
    CalendarClear,
    CalendarCompactPicker,
    CalendarConfirm,
    CalendarFooter,
    CalendarHeader,
    CalendarToday,
} from '@/components/ui/calendar'

export function CalendarButtonDemo() {
    const [date, setDate] = React.useState<Date | undefined>(new Date(2025, 7, 17))

    return (
        <Calendar mode='single' selected={date} onSelect={value => setDate(value as Date | undefined)}>
            <CalendarHeader />
            <CalendarCompactPicker />
            <CalendarFooter>
                <div className='mr-auto flex gap-2'>
                    <CalendarClear asChild className='mr-0'>
                        <Button variant='outline' size='sm'>
                            Clear
                        </Button>
                    </CalendarClear>
                    <CalendarToday asChild className='mr-0'>
                        <Button variant='tonal' size='sm'>
                            Today
                        </Button>
                    </CalendarToday>
                </div>
                <CalendarCancel asChild>
                    <Button variant='text' size='sm'>
                        Cancel
                    </Button>
                </CalendarCancel>
                <CalendarConfirm asChild>
                    <Button size='sm'>OK</Button>
                </CalendarConfirm>
            </CalendarFooter>
        </Calendar>
    )
}

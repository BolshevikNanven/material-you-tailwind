'use client'

import * as React from 'react'
import type { DateRange } from 'react-day-picker'

import {
    Calendar,
    CalendarCancel,
    CalendarClear,
    CalendarConfirm,
    CalendarFooter,
    CalendarHeader,
    CalendarRangePicker,
    CalendarToday,
} from '@/components/ui/calendar'

export function CalendarRangeDemo() {
    const [range, setRange] = React.useState<DateRange | undefined>({
        from: new Date(2025, 7, 17),
        to: new Date(2025, 7, 23),
    })

    return (
        <Calendar mode='range' selected={range} onSelect={value => setRange(value as DateRange | undefined)}>
            <CalendarHeader />
            <CalendarRangePicker />
            <CalendarFooter>
                <div className='mr-auto flex gap-2'>
                    <CalendarClear className='mr-0'>Clear</CalendarClear>
                    <CalendarToday className='mr-0'>Today</CalendarToday>
                </div>
                <CalendarCancel>Cancel</CalendarCancel>
                <CalendarConfirm>OK</CalendarConfirm>
            </CalendarFooter>
        </Calendar>
    )
}

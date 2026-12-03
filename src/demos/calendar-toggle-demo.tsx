'use client'

import * as React from 'react'

import {
    Calendar,
    CalendarCancel,
    CalendarClear,
    CalendarCompactPicker,
    CalendarConfirm,
    CalendarFooter,
    CalendarHeader,
    CalendarInputPicker,
} from '@/components/ui/calendar'

export function CalendarToggleDemo() {
    const [date, setDate] = React.useState<Date | undefined>(new Date(2025, 7, 17))
    const [isInputPicker, setIsInputPicker] = React.useState(false)

    return (
        <Calendar mode='single' selected={date} onSelect={value => setDate(value as Date | undefined)}>
            <CalendarHeader showVariantToggle onVariantToggle={() => setIsInputPicker(prev => !prev)} />
            {isInputPicker ? <CalendarInputPicker /> : <CalendarCompactPicker />}
            <CalendarFooter>
                <CalendarClear>Clear</CalendarClear>
                <CalendarCancel>Cancel</CalendarCancel>
                <CalendarConfirm>OK</CalendarConfirm>
            </CalendarFooter>
        </Calendar>
    )
}

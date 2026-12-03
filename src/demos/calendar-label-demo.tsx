'use client'

import * as React from 'react'
import type { DateRange } from 'react-day-picker'
import { zhCN } from 'react-day-picker/locale'

import {
    Calendar,
    CalendarCancel,
    CalendarClear,
    CalendarCompactPicker,
    CalendarConfirm,
    CalendarFooter,
    CalendarHeader,
    CalendarInputPicker,
    type CalendarSelectionValue,
    type CalendarTranslations,
} from '@/components/ui/calendar'

const translations: Partial<CalendarTranslations> = {
    selectDate: '选择日期',
    enterDate: '输入日期',
    switchToInput: '切换到输入',
    switchToCalendar: '切换到日历',
    previousMonth: '上个月',
    nextMonth: '下个月',
    selectYear: '选择年份',
    date: '日期',
    invalidFormat: '格式无效，请使用 {format}',
    outOfRange: '超出可选范围',
}

export function CalendarLabelDemo() {
    const [date, setDate] = React.useState<Date | undefined>(new Date(2025, 7, 17))
    const [isInputPicker, setIsInputPicker] = React.useState(false)

    return (
        <Calendar
            locale={zhCN}
            translations={translations}
            mode='single'
            selected={date}
            onSelect={value => setDate(value as Date | undefined)}
        >
            <CalendarHeader
                title='预约日期'
                label={formatCalendarLabel}
                showVariantToggle
                onVariantToggle={() => setIsInputPicker(prev => !prev)}
            />
            {isInputPicker ? <CalendarInputPicker /> : <CalendarCompactPicker />}
            <CalendarFooter>
                <CalendarClear>清除</CalendarClear>
                <CalendarCancel>取消</CalendarCancel>
                <CalendarConfirm>保存</CalendarConfirm>
            </CalendarFooter>
        </Calendar>
    )
}

function formatCalendarLabel(value: CalendarSelectionValue) {
    if (value instanceof Date) {
        return new Intl.DateTimeFormat('zh-CN', {
            dateStyle: 'medium',
        }).format(value)
    }

    if (isDateRange(value)) {
        return [value.from, value.to].filter(Boolean).map(date => formatShortDate(date)).join(' 至 ') || '选择日期范围'
    }

    return '选择日期'
}

function formatShortDate(date?: Date) {
    if (!date) return ''

    return new Intl.DateTimeFormat('zh-CN', {
        month: 'short',
        day: 'numeric',
    }).format(date)
}

function isDateRange(value: CalendarSelectionValue): value is DateRange {
    return !!value && !(value instanceof Date) && typeof value === 'object' && ('from' in value || 'to' in value)
}

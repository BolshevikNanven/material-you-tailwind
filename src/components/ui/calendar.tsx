'use client'

import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import {
    DateLib,
    DayPicker,
    DayFlag,
    SelectionState,
    UI,
    dateMatchModifiers,
    defaultLocale,
    formatCaption,
    formatMonthDropdown,
    formatWeekdayName,
    formatYearDropdown,
    rangeContainsModifiers,
    type DateRange,
    type DayButtonProps,
    type DayProps,
    type DayPickerProps,
    type MonthProps,
} from 'react-day-picker'

import { cn } from '@/lib/utils'
import { Button } from './button'
import { TextField } from './text-field'

// Material Symbols (Apache License 2.0), inlined so the component needs no icon package.
function ArrowDropDownIcon(props: React.ComponentProps<'svg'>) {
    return (
        <svg width='1em' height='1em' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' {...props}>
            <path d='M11.475 14.475L7.85 10.85q-.075-.075-.112-.162T7.7 10.5q0-.2.138-.35T8.2 10h7.6q.225 0 .363.15t.137.35q0 .05-.15.35l-3.625 3.625q-.125.125-.25.175T12 14.7t-.275-.05t-.25-.175' />
        </svg>
    )
}

function CheckIcon(props: React.ComponentProps<'svg'>) {
    return (
        <svg width='1em' height='1em' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' {...props}>
            <path d='m9.55 15.15l8.475-8.475q.3-.3.7-.3t.7.3t.3.713t-.3.712l-9.175 9.2q-.3.3-.7.3t-.7-.3L4.55 13q-.3-.3-.288-.712t.313-.713t.713-.3t.712.3z' />
        </svg>
    )
}

function ChevronLeftIcon(props: React.ComponentProps<'svg'>) {
    return (
        <svg width='1em' height='1em' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' {...props}>
            <path d='m10.8 12l3.9 3.9q.275.275.275.7t-.275.7t-.7.275t-.7-.275l-4.6-4.6q-.15-.15-.212-.325T8.425 12t.063-.375t.212-.325l4.6-4.6q.275-.275.7-.275t.7.275t.275.7t-.275.7z' />
        </svg>
    )
}

function ChevronRightIcon(props: React.ComponentProps<'svg'>) {
    return (
        <svg width='1em' height='1em' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' {...props}>
            <path d='M12.6 12L8.7 8.1q-.275-.275-.275-.7t.275-.7t.7-.275t.7.275l4.6 4.6q.15.15.213.325t.062.375t-.062.375t-.213.325l-4.6 4.6q-.275.275-.7.275t-.7-.275t-.275-.7t.275-.7z' />
        </svg>
    )
}

function EditIcon(props: React.ComponentProps<'svg'>) {
    return (
        <svg width='1em' height='1em' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' {...props}>
            <path d='M4 21q-.425 0-.712-.288T3 20v-2.425q0-.4.15-.763t.425-.637L16.2 3.575q.3-.275.663-.425t.762-.15t.775.15t.65.45L20.425 5q.3.275.437.65T21 6.4q0 .4-.138.763t-.437.662l-12.6 12.6q-.275.275-.638.425t-.762.15zM17.6 7.8L19 6.4L17.6 5l-1.4 1.4z' />
        </svg>
    )
}

function CalendarTodayIcon(props: React.ComponentProps<'svg'>) {
    return (
        <svg width='1em' height='1em' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' {...props}>
            <path d='M5 22q-.825 0-1.412-.587T3 20V6q0-.825.588-1.412T5 4h1V3q0-.425.288-.712T7 2t.713.288T8 3v1h8V3q0-.425.288-.712T17 2t.713.288T18 3v1h1q.825 0 1.413.588T21 6v14q0 .825-.587 1.413T19 22zm0-2h14V10H5zM5 8h14V6H5zm0 0V6z' />
        </svg>
    )
}

type CalendarView = 'day' | 'month' | 'year'
type CalendarSelectionValue = Date | DateRange | undefined

type CalendarTranslations = {
    selectDate: string
    selectDates: string
    enterDate: string
    enterDates: string
    switchToInput: string
    switchToCalendar: string
    previousMonth: string
    nextMonth: string
    previousYear: string
    nextYear: string
    selectMonth: string
    selectYear: string
    date: string
    startDate: string
    endDate: string
    /** `{format}` is replaced with the input placeholder, e.g. `mm/dd/yyyy`. */
    invalidFormat: string
    outOfRange: string
    invalidRange: string
}

type CalendarProps = Omit<DayPickerProps, 'mode' | 'selected' | 'onSelect' | 'month' | 'defaultMonth' | 'onMonthChange'> & {
    mode?: 'single' | 'range'
    selected?: Date | DateRange
    onSelect?: (value: CalendarSelectionValue) => void
    translations?: Partial<CalendarTranslations>
    children?: React.ReactNode
}

type CalendarDayPickerOptions = Omit<CalendarProps, 'mode' | 'selected' | 'onSelect' | 'children' | 'translations'>
type CalendarDateLibOptions = NonNullable<ConstructorParameters<typeof DateLib>[0]>

type YearRange = {
    start: number
    end: number
}

type InputDateToken = 'd' | 'M' | 'y'

type InputDateFormat = {
    order: InputDateToken[]
    separator: string
    placeholder: string
    pattern: RegExp
}

type RangePickerBounds = {
    startMonth: Date
    endMonth: Date
}

type RangePickerScrollAnchor = {
    monthKey: string
    top: number
}

type CalendarContextValue = {
    mode: 'single' | 'range'
    isRange: boolean
    selectedSingle?: Date
    selectedRange?: DateRange
    selectedValue: CalendarSelectionValue
    displayMonth: Date
    setDisplayMonth: (month: Date) => void
    view: CalendarView
    setView: (view: CalendarView) => void
    selectSingle: (date: Date | undefined) => void
    selectRange: (range: DateRange | undefined) => void
    selectToday: () => void
    todayScrollToken: number
    clear: () => void
    isDateDisabled: (date: Date | undefined) => boolean
    isDateOutOfRange: (date: Date | undefined) => boolean
    isRangeDisabled: (range: DateRange | undefined) => boolean
    isInputMode: boolean
    registerInputPicker: () => () => void
    closeView: (returnFocus: boolean) => void
    hasMountedRef: React.RefObject<boolean>
    panelId: string
    t: CalendarTranslations
    inputFormat: InputDateFormat
    classNames?: DayPickerProps['classNames']
    components?: DayPickerProps['components']
    showOutsideDays?: boolean
    yearRange: YearRange
    dayPickerProps: CalendarDayPickerOptions
    dateLib: DateLib
    dateLibOptions: CalendarDateLibOptions
}

const DEFAULT_START_YEAR = 1900
const DEFAULT_END_YEAR = 2100
const RANGE_PICKER_BOUNDARY_MONTHS = 3
const RANGE_PICKER_SCROLL_THRESHOLD = 96
const RANGE_PICKER_WEEKDAY_HEIGHT = 48
const DEFAULT_TRANSLATIONS: CalendarTranslations = {
    selectDate: 'Select date',
    selectDates: 'Select dates',
    enterDate: 'Enter date',
    enterDates: 'Enter dates',
    switchToInput: 'Switch to input',
    switchToCalendar: 'Switch to calendar',
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
    previousYear: 'Previous year',
    nextYear: 'Next year',
    selectMonth: 'Select month',
    selectYear: 'Select year',
    date: 'Date',
    startDate: 'Start date',
    endDate: 'End date',
    invalidFormat: 'Invalid format. Use: {format}',
    outOfRange: 'Out of range',
    invalidRange: 'Invalid range',
}
// MotionScheme.expressive() fastSpatialSpec (damping 0.6, stiffness 800) sampled into `linear()` over 400ms,
// the same spring ButtonGroup uses for its shape morph.
const SPRING_EASING =
    'linear(0,0.054,0.185,0.352,0.527,0.69,0.827,0.934,1.011,1.06,1.086,1.095,1.091,1.079,1.063,1.047,1.031,1.018,1.007,1,0.995,0.992,0.991,0.991,0.992,0.994,0.995,0.997,0.998,0.999,1,1,1)'
const EMPHASIZED_DECELERATE = 'cubic-bezier(0.05,0.7,0.1,1)'
const FOCUS_RING =
    'outline-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-secondary focus-visible:outline-solid'
// Radius springs on press; colors keep the standard 150ms fade.
const SHAPE_TRANSITION =
    '[transition:border-radius_400ms_var(--calendar-spring),background-color_150ms_cubic-bezier(0.2,0,0,1),color_150ms_cubic-bezier(0.2,0,0,1),border-color_150ms_cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none'
const STATE_LAYER =
    'after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-current after:opacity-0 after:transition-opacity after:duration-150 hover:after:opacity-8 active:after:opacity-10'
const CalendarContext = React.createContext<CalendarContextValue | null>(null)

function prefersReducedMotion() {
    return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Fade a panel in when it replaces another one. Skipped on the calendar's first render so a dialog or popover
// opening does not animate twice.
function useCalendarEnterAnimation(ref: React.RefObject<HTMLElement | null>) {
    const { hasMountedRef } = useCalendarContext()

    React.useLayoutEffect(() => {
        if (!hasMountedRef.current || prefersReducedMotion()) return

        ref.current?.animate(
            [
                { opacity: 0, transform: 'translateY(8px)' },
                { opacity: 1, transform: 'none' },
            ],
            { duration: 250, easing: EMPHASIZED_DECELERATE },
        )
    }, [hasMountedRef, ref])
}

function useCalendarContext() {
    const context = React.useContext(CalendarContext)

    if (!context) {
        throw new Error('Calendar components must be used within Calendar')
    }

    return context
}

function Calendar(calendarProps: CalendarProps) {
    const {
        className,
        children,
        mode = 'single',
        selected,
        onSelect,
        showOutsideDays,
        classNames,
        components,
        translations,
        ...props
    } = calendarProps
    const isRange = mode === 'range'
    const isSelectedControlled = Object.prototype.hasOwnProperty.call(calendarProps, 'selected')
    const dayPickerProps = props
    const [view, setView] = React.useState<CalendarView>('day')
    const [internalSingle, setInternalSingle] = React.useState<Date | undefined>()
    const [internalRange, setInternalRange] = React.useState<DateRange | undefined>()
    const [internalMonth, setInternalMonth] = React.useState(() => startOfMonth(getSelectedMonth(selected) ?? new Date()))
    const [todayScrollToken, setTodayScrollToken] = React.useState(0)
    const [inputPickerCount, setInputPickerCount] = React.useState(0)
    const dateLibOptions = getDateLibOptions(dayPickerProps)
    const dateLib = new DateLib(dateLibOptions, dayPickerProps.dateLib)
    const t = { ...DEFAULT_TRANSLATIONS, ...translations }
    const inputFormat = getInputDateFormat(dateLibOptions.locale)
    const panelId = React.useId()
    const rootRef = React.useRef<HTMLDivElement>(null)
    const hasMountedRef = React.useRef(false)
    const pendingToggleFocusRef = React.useRef<CalendarView | null>(null)

    React.useEffect(() => {
        hasMountedRef.current = true
    }, [])

    // After a year/month panel closes, hand focus back to the menu button that opened it.
    React.useEffect(() => {
        const pending = pendingToggleFocusRef.current
        if (!pending || view !== 'day') return

        pendingToggleFocusRef.current = null
        rootRef.current?.querySelector<HTMLElement>(`[data-calendar-view-toggle="${pending}"]`)?.focus()
    }, [view])

    const selectedSingle = isSelectedControlled ? (isDate(selected) ? selected : undefined) : internalSingle
    const selectedRange = isSelectedControlled ? (isDateRangeValue(selected) ? selected : undefined) : internalRange
    const selectedValue = isRange ? selectedRange : selectedSingle
    const displayMonth = startOfMonth(internalMonth)
    const yearRange = getYearRange(dayPickerProps, displayMonth)

    const isDateDisabled = (date: Date | undefined) => isCalendarDateDisabled(date, dayPickerProps.disabled, dateLib)
    const isRangeDisabled = (range: DateRange | undefined) =>
        isCalendarRangeDisabled(range, dayPickerProps.disabled, dateLib, getRangeExcludeDisabled(dayPickerProps))
    const isDateOutOfRange = (date: Date | undefined) =>
        !!date && (isDateDisabled(date) || isCalendarDateOutOfBounds(date, dayPickerProps))

    const [registerInputPicker] = React.useState(() => () => {
        setInputPickerCount(count => count + 1)
        return () => setInputPickerCount(count => count - 1)
    })

    const closeView = (returnFocus: boolean) => {
        if (view === 'day') return
        if (returnFocus) pendingToggleFocusRef.current = view
        setView('day')
    }

    const setDisplayMonth = (nextMonth: Date) => {
        const normalized = startOfMonth(nextMonth)
        setInternalMonth(normalized)
    }

    const selectSingle = (date: Date | undefined) => {
        if (isDateDisabled(date)) return

        if (!isSelectedControlled) {
            setInternalSingle(date)
        }
        if (date) {
            setDisplayMonth(date)
        }
        onSelect?.(date)
    }

    const selectRange = (range: DateRange | undefined) => {
        if (isRangeDisabled(range)) return

        if (!isSelectedControlled) {
            setInternalRange(range)
        }
        if (range?.from) {
            setDisplayMonth(range.from)
        }
        onSelect?.(range)
    }

    const clear = () => {
        if (isRange) {
            selectRange(undefined)
        } else {
            selectSingle(undefined)
        }
        setView('day')
    }

    const selectToday = () => {
        const today = dateLib.today()
        if (isDateDisabled(today)) return

        if (isRange) {
            selectRange({ from: today })
        } else {
            selectSingle(today)
        }
        setDisplayMonth(today)
        setView('day')
        setTodayScrollToken(token => token + 1)
    }

    const contextValue: CalendarContextValue = {
        mode,
        isRange,
        selectedSingle,
        selectedRange,
        selectedValue,
        displayMonth,
        setDisplayMonth,
        view,
        setView,
        selectSingle,
        selectRange,
        selectToday,
        todayScrollToken,
        clear,
        isDateDisabled,
        isDateOutOfRange,
        isRangeDisabled,
        isInputMode: inputPickerCount > 0,
        registerInputPicker,
        closeView,
        hasMountedRef,
        panelId,
        t,
        inputFormat,
        classNames,
        components,
        showOutsideDays,
        yearRange,
        dateLib,
        dateLibOptions,
        dayPickerProps,
    }

    return (
        <CalendarContext.Provider value={contextValue}>
            <div
                ref={rootRef}
                data-slot='calendar'
                className={cn(
                    'inline-flex min-w-90 flex-col overflow-hidden rounded-[28px] bg-surface-container-high text-on-surface',
                    className,
                )}
                style={{ '--calendar-spring': SPRING_EASING } as React.CSSProperties}
            >
                {children}
            </div>
        </CalendarContext.Provider>
    )
}

function CalendarHeader({
    title,
    label,
    leading,
    actions,
    showVariantToggle = false,
    onVariantToggle,
    className,
    ...props
}: React.ComponentProps<'div'> & {
    title?: React.ReactNode
    label?: (value: CalendarSelectionValue) => string
    leading?: React.ReactNode
    actions?: React.ReactNode
    showVariantToggle?: boolean
    onVariantToggle?: () => void
}) {
    const { isRange, isInputMode, selectedValue, dateLib, t } = useCalendarContext()
    const headline = label?.(selectedValue) ?? formatHeaderLabel(selectedValue, isRange, isInputMode, dateLib, t)

    return (
        <div
            data-slot='calendar-header'
            className={cn('flex w-full flex-col border-b border-outline-variant pt-4 pr-3 pb-3 pl-6', className)}
            {...props}
        >
            {(leading || actions) && (
                <div data-slot='calendar-header-bar' className='-mt-2 mb-2 -ml-4 flex min-h-12 items-center gap-2'>
                    {leading}
                    {actions && <div className='ml-auto flex items-center gap-2'>{actions}</div>}
                </div>
            )}
            <p className='text-sm leading-5 font-medium text-on-surface-variant'>
                {title ?? (isRange ? t.selectDates : t.selectDate)}
            </p>
            <div className='mt-9 flex w-full items-center gap-2'>
                <p className='min-w-0 flex-1 text-[32px] leading-10 text-on-surface-variant'>{headline}</p>
                {showVariantToggle && (
                    <CalendarIconButton
                        label={isInputMode ? t.switchToCalendar : t.switchToInput}
                        onClick={onVariantToggle}
                    >
                        {isInputMode ? <CalendarTodayIcon className='size-6' /> : <EditIcon className='size-6' />}
                    </CalendarIconButton>
                )}
            </div>
        </div>
    )
}

function CalendarCompactPicker({ className, ...props }: React.ComponentProps<'div'>) {
    const { view, showOutsideDays } = useCalendarContext()

    return (
        <div data-slot='calendar-compact-picker' className={cn('flex flex-col', className)} {...props}>
            <CalendarSelectionRow />
            {view === 'year' ? <YearGrid /> : <CalendarDayPicker showOutsideDays={showOutsideDays ?? false} />}
        </div>
    )
}

type CalendarInputPickerProps = React.ComponentProps<'div'> & {
    label?: string
    placeholder?: string
    invalidFormatText?: string
    outOfRangeText?: string
}

function CalendarInputPicker({
    className,
    label,
    placeholder,
    invalidFormatText,
    outOfRangeText,
    ...props
}: CalendarInputPickerProps) {
    const { selectedSingle, selectSingle, isDateOutOfRange, registerInputPicker, inputFormat, t } = useCalendarContext()
    const rootRef = React.useRef<HTMLDivElement>(null)
    const resolvedPlaceholder = placeholder ?? inputFormat.placeholder

    React.useLayoutEffect(() => registerInputPicker(), [registerInputPicker])
    useCalendarEnterAnimation(rootRef)

    return (
        <div
            ref={rootRef}
            data-slot='calendar-input-picker'
            className={cn('flex items-start justify-center px-6 pt-4.5 pb-4', className)}
            {...props}
        >
            <CalendarTextInput
                label={label ?? t.date}
                value={formatInputDate(selectedSingle, inputFormat)}
                placeholder={resolvedPlaceholder}
                invalidFormatText={invalidFormatText ?? formatInvalidFormatText(t, resolvedPlaceholder)}
                className='w-full'
                getError={date => (isDateOutOfRange(date) ? (outOfRangeText ?? t.outOfRange) : undefined)}
                onDateChange={selectSingle}
            />
        </div>
    )
}

function CalendarRangePicker({ className, onScroll, ...props }: React.ComponentProps<'div'>) {
    const { selectedRange, todayScrollToken, dateLib, dateLibOptions, dayPickerProps } = useCalendarContext()
    const scrollAreaRef = React.useRef<HTMLDivElement>(null)
    useCalendarEnterAnimation(scrollAreaRef)
    const scrollAnchorRef = React.useRef<RangePickerScrollAnchor | null>(null)
    const initialScrollDoneRef = React.useRef(false)
    const lastTodayScrollTokenRef = React.useRef(0)
    const selectedFromTime = selectedRange?.from?.getTime()
    const selectedToTime = selectedRange?.to?.getTime()
    const [rangeBounds, setRangeBounds] = React.useState<RangePickerBounds>(() =>
        getRangePickerBounds(selectedRange, dayPickerProps.today ?? new Date()),
    )
    const weekdayLabels = React.useMemo(
        () => getWeekdayLabels(dateLib, dateLibOptions, dayPickerProps),
        [dateLib, dateLibOptions, dayPickerProps],
    )
    const numberOfMonths = getMonthDistance(rangeBounds.startMonth, rangeBounds.endMonth) + 1

    const captureScrollAnchor = React.useCallback(() => {
        const scrollArea = scrollAreaRef.current
        if (!scrollArea) return

        const viewportTop = scrollArea.getBoundingClientRect().top + RANGE_PICKER_WEEKDAY_HEIGHT
        const monthElements = Array.from(
            scrollArea.querySelectorAll<HTMLElement>('[data-calendar-range-month]'),
        )
        const anchorElement =
            monthElements.find(element => element.getBoundingClientRect().bottom > viewportTop) ?? monthElements[0]

        if (!anchorElement) return

        scrollAnchorRef.current = {
            monthKey: anchorElement.dataset.calendarRangeMonth ?? '',
            top: anchorElement.getBoundingClientRect().top - viewportTop,
        }
    }, [])

    const setRangeBoundsPreservingScroll = React.useCallback(
        (nextBounds: RangePickerBounds | ((currentBounds: RangePickerBounds) => RangePickerBounds)) => {
            captureScrollAnchor()
            setRangeBounds(currentBounds => {
                const resolvedBounds = typeof nextBounds === 'function' ? nextBounds(currentBounds) : nextBounds

                if (isSameRangePickerBounds(currentBounds, resolvedBounds)) {
                    scrollAnchorRef.current = null
                    return currentBounds
                }

                return resolvedBounds
            })
        },
        [captureScrollAnchor],
    )

    React.useEffect(() => {
        setRangeBoundsPreservingScroll(getRangePickerBounds(selectedRange, dayPickerProps.today ?? new Date()))
    }, [dayPickerProps.today, selectedFromTime, selectedToTime, selectedRange, setRangeBoundsPreservingScroll])

    React.useLayoutEffect(() => {
        const anchor = scrollAnchorRef.current
        const scrollArea = scrollAreaRef.current
        if (!anchor || !scrollArea) return

        scrollAnchorRef.current = null

        const anchorElement = scrollArea.querySelector<HTMLElement>(
            `[data-calendar-range-month="${anchor.monthKey}"]`,
        )
        if (!anchorElement) return

        const viewportTop = scrollArea.getBoundingClientRect().top + RANGE_PICKER_WEEKDAY_HEIGHT
        const nextTop = anchorElement.getBoundingClientRect().top - viewportTop
        scrollArea.scrollTop += nextTop - anchor.top
    }, [rangeBounds.startMonth, rangeBounds.endMonth])

    React.useLayoutEffect(() => {
        if (initialScrollDoneRef.current) return

        const focusDate = getRangePickerFocusDate(selectedRange, dayPickerProps.today ?? dateLib.today())
        const scrollArea = scrollAreaRef.current
        const focusMonth = scrollArea?.querySelector<HTMLElement>(
            `[data-calendar-range-month="${formatMonthKey(focusDate)}"]`,
        )
        if (!scrollArea || !focusMonth) return

        scrollArea.scrollTop = getCenteredScrollTop(scrollArea, focusMonth)
        initialScrollDoneRef.current = true
    }, [dateLib, dayPickerProps.today, rangeBounds.startMonth, rangeBounds.endMonth, selectedRange])

    React.useLayoutEffect(() => {
        if (todayScrollToken === 0) return
        if (lastTodayScrollTokenRef.current === todayScrollToken) return

        const scrollArea = scrollAreaRef.current
        const todayMonth = scrollArea?.querySelector<HTMLElement>('[data-calendar-range-today-month="true"]')
        if (!scrollArea || !todayMonth) return

        scrollArea.scrollTop = getCenteredScrollTop(scrollArea, todayMonth)
        lastTodayScrollTokenRef.current = todayScrollToken
    }, [todayScrollToken, rangeBounds.startMonth, rangeBounds.endMonth])

    const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
        onScroll?.(event)

        const scrollArea = event.currentTarget
        const isNearTop = scrollArea.scrollTop < RANGE_PICKER_SCROLL_THRESHOLD
        const isNearBottom =
            scrollArea.scrollHeight - scrollArea.clientHeight - scrollArea.scrollTop < RANGE_PICKER_SCROLL_THRESHOLD

        if (!isNearTop && !isNearBottom) return

        setRangeBoundsPreservingScroll(currentBounds => ({
            startMonth: isNearTop ? addCalendarMonths(currentBounds.startMonth, -1) : currentBounds.startMonth,
            endMonth: isNearBottom ? addCalendarMonths(currentBounds.endMonth, 1) : currentBounds.endMonth,
        }))
    }

    return (
        <div
            ref={scrollAreaRef}
            data-slot='calendar-range-picker'
            className={cn('max-h-114 overflow-y-auto overscroll-contain', className)}
            onScroll={handleScroll}
            {...props}
        >
            <div className='sticky top-0 z-20 mx-3 flex h-12 bg-surface-container-high'>
                {weekdayLabels.map((day, index) => (
                    <div key={`${day}-${index}`} className='flex h-12 w-12 items-center justify-center text-base leading-6'>
                        {day}
                    </div>
                ))}
            </div>
            <CalendarRangeDayPicker
                month={rangeBounds.startMonth}
                showOutsideDays={false}
                hideWeekdays
                numberOfMonths={numberOfMonths}
            />
        </div>
    )
}

type CalendarRangeInputPickerProps = React.ComponentProps<'div'> & {
    startLabel?: string
    endLabel?: string
    placeholder?: string
    invalidFormatText?: string
    outOfRangeText?: string
    invalidRangeText?: string
}

function CalendarRangeInputPicker({
    className,
    startLabel,
    endLabel,
    placeholder,
    invalidFormatText,
    outOfRangeText,
    invalidRangeText,
    ...props
}: CalendarRangeInputPickerProps) {
    const { selectedRange, selectRange, isDateOutOfRange, isRangeDisabled, registerInputPicker, dateLib, inputFormat, t } =
        useCalendarContext()
    const rootRef = React.useRef<HTMLDivElement>(null)
    const from = selectedRange?.from
    const to = selectedRange?.to
    const resolvedPlaceholder = placeholder ?? inputFormat.placeholder
    const resolvedInvalidFormatText = invalidFormatText ?? formatInvalidFormatText(t, resolvedPlaceholder)
    const resolvedOutOfRangeText = outOfRangeText ?? t.outOfRange

    React.useLayoutEffect(() => registerInputPicker(), [registerInputPicker])
    useCalendarEnterAnimation(rootRef)

    const getRangeError = (range: DateRange) => {
        if (range.from && range.to && dateLib.differenceInCalendarDays(range.to, range.from) < 0) {
            return invalidRangeText ?? t.invalidRange
        }
        if (isRangeDisabled(range)) return resolvedOutOfRangeText
        return undefined
    }

    return (
        <div
            ref={rootRef}
            data-slot='calendar-range-input-picker'
            className={cn('flex items-start gap-3 px-6 pt-4.5 pb-4', className)}
            {...props}
        >
            <CalendarTextInput
                label={startLabel ?? t.startDate}
                value={formatInputDate(from, inputFormat)}
                placeholder={resolvedPlaceholder}
                invalidFormatText={resolvedInvalidFormatText}
                className='min-w-0 flex-1'
                getError={date =>
                    isDateOutOfRange(date) ? resolvedOutOfRangeText : getRangeError({ from: date, to })
                }
                onDateChange={date => selectRange({ from: date, to })}
            />
            <CalendarTextInput
                label={endLabel ?? t.endDate}
                value={formatInputDate(to, inputFormat)}
                placeholder={resolvedPlaceholder}
                invalidFormatText={resolvedInvalidFormatText}
                className='min-w-0 flex-1'
                getError={date =>
                    isDateOutOfRange(date) ? resolvedOutOfRangeText : getRangeError({ from, to: date })
                }
                onDateChange={date => selectRange({ from, to: date })}
            />
        </div>
    )
}

function CalendarPicker({ className, ...props }: React.ComponentProps<'div'>) {
    const { view, showOutsideDays } = useCalendarContext()

    return (
        <div data-slot='calendar-picker' className={cn('flex flex-col', className)} {...props}>
            {view === 'day' ? (
                <>
                    <DockedSelectionRow />
                    <CalendarDayPicker showOutsideDays={showOutsideDays ?? true} />
                </>
            ) : (
                <DockedList />
            )}
        </div>
    )
}

function CalendarDayPicker({
    hideWeekdays = false,
    numberOfMonths,
    showOutsideDays,
}: {
    hideWeekdays?: boolean
    numberOfMonths?: DayPickerProps['numberOfMonths']
    showOutsideDays?: DayPickerProps['showOutsideDays']
}) {
    const {
        displayMonth,
        setDisplayMonth,
        selectedSingle,
        selectSingle,
        classNames,
        components,
        dayPickerProps,
    } = useCalendarContext()
    const rootRef = React.useRef<HTMLDivElement>(null)
    const monthIndex = getMonthIndex(displayMonth)
    const previousMonthIndexRef = React.useRef(monthIndex)

    useCalendarEnterAnimation(rootRef)

    // Slide the new month's weeks in from the side we are moving towards; weekday labels stay put.
    React.useLayoutEffect(() => {
        const previous = previousMonthIndexRef.current
        previousMonthIndexRef.current = monthIndex
        if (previous === monthIndex || prefersReducedMotion()) return

        const direction = monthIndex > previous ? 1 : -1
        rootRef.current?.querySelector('tbody')?.animate(
            [
                { opacity: 0, transform: `translateX(${direction * 32}px)` },
                { opacity: 1, transform: 'none' },
            ],
            { duration: 300, easing: EMPHASIZED_DECELERATE },
        )
    }, [monthIndex])

    return (
        <div ref={rootRef} className='overflow-hidden'>
            <DayPicker
                mode='single'
                month={displayMonth}
                onMonthChange={setDisplayMonth}
                selected={selectedSingle}
                onSelect={selectSingle}
                numberOfMonths={numberOfMonths}
                showOutsideDays={showOutsideDays}
                fixedWeeks
                classNames={getCalendarDayPickerClassNames(hideWeekdays, classNames)}
                components={getCalendarDayPickerComponents(components)}
                {...dayPickerProps}
            />
        </div>
    )
}

function CalendarRangeDayPicker({
    hideWeekdays = false,
    month,
    numberOfMonths,
    showOutsideDays,
}: {
    hideWeekdays?: boolean
    month?: DayPickerProps['month']
    numberOfMonths?: DayPickerProps['numberOfMonths']
    showOutsideDays?: DayPickerProps['showOutsideDays']
}) {
    const {
        displayMonth,
        setDisplayMonth,
        selectedRange,
        selectRange,
        isRangeDisabled,
        classNames,
        components,
        dayPickerProps,
        dateLib,
    } = useCalendarContext()

    return (
        <DayPicker
            mode='range'
            month={month ?? displayMonth}
            onMonthChange={setDisplayMonth}
            selected={selectedRange}
            onSelect={(_, triggerDate) => {
                const nextRange = getNextRangeSelection(triggerDate, selectedRange, dayPickerProps, dateLib)
                selectRange(isRangeDisabled(nextRange) ? { from: triggerDate, to: undefined } : nextRange)
            }}
            numberOfMonths={numberOfMonths}
            showOutsideDays={showOutsideDays}
            classNames={getCalendarRangeDayPickerClassNames(hideWeekdays, classNames)}
            components={getCalendarRangeDayPickerComponents(components)}
            {...dayPickerProps}
        />
    )
}

function getCalendarDayPickerClassNames(hideWeekdays: boolean, classNames: DayPickerProps['classNames']) {
    return {
        [UI.Root]: 'select-none px-3 pb-1',
        [UI.Months]: 'flex flex-col gap-4',
        [UI.Month]: 'flex flex-col',
        [UI.MonthCaption]: 'hidden',
        [UI.Nav]: 'hidden',
        [UI.MonthGrid]: 'border-collapse',
        [UI.Weekdays]: cn('flex', hideWeekdays && 'hidden'),
        [UI.Weekday]: 'flex h-12 w-12 items-center justify-center text-base leading-6 font-normal text-on-surface',
        [UI.Weeks]: 'flex flex-col',
        [UI.Week]: 'flex',
        [UI.Day]: 'relative flex h-12 w-12 items-center justify-center',
        [UI.DayButton]: 'outline-none',
        [DayFlag.outside]: 'text-on-surface-variant/38',
        [DayFlag.disabled]: 'pointer-events-none text-on-surface/38',
        [DayFlag.hidden]: 'invisible',
        [DayFlag.today]: '',
        [SelectionState.selected]: '',
        [SelectionState.range_start]: 'rounded-s-full bg-primary/12',
        [SelectionState.range_middle]: 'bg-primary/12',
        [SelectionState.range_end]: 'rounded-e-full bg-primary/12',
        ...classNames,
    }
}

function getCalendarDayPickerComponents(components: DayPickerProps['components']) {
    return {
        DayButton: CalendarDayButton,
        ...components,
    }
}

function getCalendarRangeDayPickerClassNames(hideWeekdays: boolean, classNames: DayPickerProps['classNames']) {
    return {
        [UI.Root]: 'select-none px-0 pb-0',
        [UI.Months]: 'flex flex-col',
        [UI.Month]: 'mx-3 flex w-84 flex-col',
        [UI.MonthCaption]: 'flex h-12 items-start px-6 pt-4 pb-3',
        [UI.CaptionLabel]: 'text-sm leading-5 font-medium text-on-surface-variant',
        [UI.Nav]: 'hidden',
        [UI.MonthGrid]: 'border-collapse',
        [UI.Weekdays]: cn('flex', hideWeekdays && 'hidden'),
        [UI.Weekday]: 'flex h-12 w-12 items-center justify-center text-base leading-6 font-normal text-on-surface',
        [UI.Weeks]: 'flex flex-col',
        [UI.Week]: 'flex',
        [UI.Day]: 'relative flex h-12 w-12 items-center justify-center overflow-hidden',
        [UI.DayButton]: 'outline-none',
        [DayFlag.outside]: 'text-on-surface-variant/38',
        [DayFlag.disabled]: 'pointer-events-none text-on-surface/38',
        [DayFlag.hidden]: 'invisible',
        [DayFlag.today]: '',
        [SelectionState.selected]: '',
        [SelectionState.range_start]: 'before:absolute before:top-1 before:right-0 before:bottom-1 before:left-1/2 before:bg-secondary-container',
        [SelectionState.range_middle]: 'before:absolute before:inset-x-0 before:inset-y-1 before:bg-secondary-container',
        [SelectionState.range_end]: 'before:absolute before:top-1 before:right-1/2 before:bottom-1 before:left-0 before:bg-secondary-container',
        ...classNames,
    }
}

function getCalendarRangeDayPickerComponents(components: DayPickerProps['components']) {
    return {
        Day: CalendarRangeDay,
        ...components,
        DayButton: CalendarDayButton,
        Month: CalendarRangeMonth,
    }
}

function CalendarRangeDay({ day, modifiers, className, ...props }: DayProps) {
    void day

    return (
        <td
            className={cn(className, modifiers.range_start && modifiers.range_end && 'before:hidden')}
            {...(props as React.ComponentProps<'td'>)}
        />
    )
}

function CalendarRangeMonth({ calendarMonth, displayIndex, className, ...props }: MonthProps) {
    const { dateLib } = useCalendarContext()
    const today = dateLib.today()
    const month = calendarMonth.date
    void displayIndex

    return (
        <div
            data-calendar-range-month={formatMonthKey(month)}
            data-calendar-range-today-month={isSameCalendarMonth(month, today)}
            className={className}
            {...props}
        />
    )
}

function CalendarDayButton({ className, day, modifiers, children, disabled, ...props }: DayButtonProps) {
    const { dateLib } = useCalendarContext()
    const isRangeMiddle = modifiers.range_middle && !modifiers.range_start && !modifiers.range_end
    const isRangeEndpoint = modifiers.range_start || modifiers.range_end
    const isSelected = (modifiers.selected && !isRangeMiddle) || isRangeEndpoint
    const isDisabled = disabled || modifiers.disabled

    return (
        <button
            data-day={formatDataDay(day.date, dateLib)}
            disabled={isDisabled}
            className={cn(
                // 20px is the exact half height: a 9999px radius would be clamped and spend the spring off-screen.
                'relative z-10 flex size-10 items-center justify-center rounded-[20px] text-base leading-6',
                SHAPE_TRANSITION,
                STATE_LAYER,
                FOCUS_RING,
                'focus-visible:outline-offset-1',
                'active:rounded-xl',
                modifiers.today && !isSelected && 'border border-primary text-primary',
                modifiers.outside && 'text-on-surface-variant/38',
                isDisabled && 'pointer-events-none text-on-surface/38',
                isRangeMiddle && 'bg-transparent text-on-secondary-container',
                isSelected && 'bg-primary text-on-primary',
                className,
            )}
            {...props}
        >
            <span className='relative'>{children}</span>
        </button>
    )
}

function CalendarSelectionRow() {
    const { displayMonth, setDisplayMonth, view, setView, closeView, dateLib, dateLibOptions, dayPickerProps, t } =
        useCalendarContext()

    return (
        <div className='flex h-14 items-center justify-between pr-3 pl-4'>
            <CalendarMenuButton
                viewToggle='year'
                expanded={view === 'year'}
                onClick={() => (view === 'year' ? closeView(true) : setView('year'))}
            >
                {formatMonthYear(displayMonth, dateLib, dateLibOptions, dayPickerProps.formatters)}
            </CalendarMenuButton>
            <div className={cn('flex items-center', view === 'year' && 'hidden')}>
                <CalendarIconButton label={t.previousMonth} onClick={() => setDisplayMonth(dateLib.addMonths(displayMonth, -1))}>
                    <ChevronLeftIcon className='size-6' />
                </CalendarIconButton>
                <CalendarIconButton label={t.nextMonth} onClick={() => setDisplayMonth(dateLib.addMonths(displayMonth, 1))}>
                    <ChevronRightIcon className='size-6' />
                </CalendarIconButton>
            </div>
        </div>
    )
}

function DockedSelectionRow() {
    const { displayMonth, setDisplayMonth, setView, dateLib, dayPickerProps, t } = useCalendarContext()
    const year = dateLib.getYear(displayMonth)

    return (
        <div className='flex h-16 items-center justify-between px-1'>
            <div className='flex items-center justify-center'>
                <CalendarIconButton label={t.previousMonth} onClick={() => setDisplayMonth(dateLib.addMonths(displayMonth, -1))}>
                    <ChevronLeftIcon className='size-6' />
                </CalendarIconButton>
                <CalendarMenuButton viewToggle='month' onClick={() => setView('month')}>
                    {formatMonthName(displayMonth, dateLib, 'short', dayPickerProps.formatters)}
                </CalendarMenuButton>
                <CalendarIconButton label={t.nextMonth} onClick={() => setDisplayMonth(dateLib.addMonths(displayMonth, 1))}>
                    <ChevronRightIcon className='size-6' />
                </CalendarIconButton>
            </div>
            <div className='flex items-center justify-center'>
                <CalendarIconButton label={t.previousYear} onClick={() => setDisplayMonth(dateLib.setYear(displayMonth, year - 1))}>
                    <ChevronLeftIcon className='size-6' />
                </CalendarIconButton>
                <CalendarMenuButton viewToggle='year' onClick={() => setView('year')}>
                    {formatYear(year, dateLib, dayPickerProps.formatters)}
                </CalendarMenuButton>
                <CalendarIconButton label={t.nextYear} onClick={() => setDisplayMonth(dateLib.setYear(displayMonth, year + 1))}>
                    <ChevronRightIcon className='size-6' />
                </CalendarIconButton>
            </div>
        </div>
    )
}

function DockedList() {
    const { displayMonth, setDisplayMonth, view, closeView, panelId, yearRange, dateLib, dayPickerProps, t } =
        useCalendarContext()
    const years = React.useMemo(() => getYears(yearRange), [yearRange])
    const monthLabels = React.useMemo(
        () => getMonthLabels(dateLib, dayPickerProps.formatters, dateLib.getYear(displayMonth)),
        [dateLib, dayPickerProps.formatters, displayMonth],
    )
    const listRef = React.useRef<HTMLDivElement>(null)
    const isMonthView = view === 'month'

    useCalendarEnterAnimation(listRef)

    React.useLayoutEffect(() => {
        focusSelectedOption(listRef.current)
    }, [view])

    const select = (date: Date) => {
        setDisplayMonth(date)
        closeView(true)
    }

    return (
        <>
            <div className='flex h-16 items-center justify-between border-b border-outline-variant px-11'>
                <CalendarMenuButton
                    expanded={isMonthView}
                    disabled={view === 'year'}
                    onClick={() => closeView(true)}
                >
                    {formatMonthName(displayMonth, dateLib, 'short', dayPickerProps.formatters)}
                </CalendarMenuButton>
                <CalendarMenuButton
                    expanded={view === 'year'}
                    disabled={isMonthView}
                    onClick={() => closeView(true)}
                >
                    {formatYear(dateLib.getYear(displayMonth), dateLib, dayPickerProps.formatters)}
                </CalendarMenuButton>
            </div>
            <div
                ref={listRef}
                id={panelId}
                role='listbox'
                aria-label={isMonthView ? t.selectMonth : t.selectYear}
                className='relative flex max-h-113 flex-col overflow-y-auto pb-5'
                onKeyDown={event => handleOptionKeyDown(event, 1, () => closeView(true))}
            >
                {isMonthView
                    ? monthLabels.map((label, index) => (
                          <DockedListItem
                              key={index}
                              selected={index === dateLib.getMonth(displayMonth)}
                              onClick={() => select(dateLib.setMonth(displayMonth, index))}
                          >
                              {label}
                          </DockedListItem>
                      ))
                    : years.map(year => (
                          <DockedListItem
                              key={year}
                              selected={year === dateLib.getYear(displayMonth)}
                              onClick={() => select(dateLib.setYear(displayMonth, year))}
                          >
                              {formatYear(year, dateLib, dayPickerProps.formatters)}
                          </DockedListItem>
                      ))}
            </div>
        </>
    )
}

function DockedListItem({
    selected,
    children,
    className,
    ...props
}: React.ComponentProps<'button'> & {
    selected: boolean
}) {
    return (
        <button
            type='button'
            role='option'
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            className={cn(
                'relative flex min-h-12 shrink-0 items-center gap-4 px-4 py-1 text-left text-base leading-6 transition-colors duration-150',
                STATE_LAYER,
                FOCUS_RING,
                'focus-visible:-outline-offset-3',
                selected && 'bg-on-surface/8',
                className,
            )}
            {...props}
        >
            <span className='flex size-6 shrink-0 items-center justify-center'>{selected && <CheckIcon />}</span>
            <span className='min-w-66'>{children}</span>
        </button>
    )
}

function YearGrid() {
    const { yearRange, displayMonth, setDisplayMonth, closeView, panelId, dateLib, dayPickerProps, t } =
        useCalendarContext()
    const years = React.useMemo(() => getYears(yearRange), [yearRange])
    const selectedYear = dateLib.getYear(displayMonth)
    const gridRef = React.useRef<HTMLDivElement>(null)

    useCalendarEnterAnimation(gridRef)

    React.useLayoutEffect(() => {
        focusSelectedOption(gridRef.current)
    }, [])

    return (
        <div
            ref={gridRef}
            id={panelId}
            role='listbox'
            aria-label={t.selectYear}
            aria-orientation='horizontal'
            className='relative grid h-85 w-full grid-cols-[repeat(3,auto)] content-start justify-between gap-y-4 overflow-y-auto px-6 py-4'
            onKeyDown={event => handleOptionKeyDown(event, 3, () => closeView(true))}
        >
            {years.map(year => {
                const selected = year === selectedYear

                return (
                    <button
                        key={year}
                        type='button'
                        role='option'
                        aria-selected={selected}
                        tabIndex={selected ? 0 : -1}
                        className={cn(
                            'relative flex h-9 w-18 items-center justify-center rounded-[18px] text-base leading-6 text-on-surface-variant active:rounded-lg',
                            SHAPE_TRANSITION,
                            STATE_LAYER,
                            FOCUS_RING,
                            selected && 'bg-primary font-medium text-on-primary',
                        )}
                        onClick={() => {
                            setDisplayMonth(dateLib.setYear(displayMonth, year))
                            closeView(true)
                        }}
                    >
                        <span className='relative'>{formatYear(year, dateLib, dayPickerProps.formatters)}</span>
                    </button>
                )
            })}
        </div>
    )
}

// Move focus to the selected option and centre it in the scroll area without scrolling the page.
function focusSelectedOption(container: HTMLElement | null) {
    const selected = container?.querySelector<HTMLElement>('[role=option][aria-selected=true]')
    if (!container || !selected) return

    container.scrollTop = selected.offsetTop - container.clientHeight / 2 + selected.offsetHeight / 2
    selected.focus({ preventScroll: true })
}

function handleOptionKeyDown(event: React.KeyboardEvent<HTMLElement>, columns: number, onEscape: () => void) {
    const options = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('[role=option]'))
    const index = options.indexOf(document.activeElement as HTMLElement)
    let next: number

    switch (event.key) {
        case 'ArrowRight':
            if (columns === 1) return
            next = index + 1
            break
        case 'ArrowLeft':
            if (columns === 1) return
            next = index - 1
            break
        case 'ArrowDown':
            next = index + columns
            break
        case 'ArrowUp':
            next = index - columns
            break
        case 'Home':
            next = 0
            break
        case 'End':
            next = options.length - 1
            break
        case 'Escape':
            event.preventDefault()
            onEscape()
            return
        default:
            return
    }

    event.preventDefault()
    const target = options[Math.max(0, Math.min(options.length - 1, next))]
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'nearest' })
}

function CalendarTextInput({
    label,
    value,
    placeholder,
    invalidFormatText,
    className,
    getError,
    onDateChange,
}: {
    label: string
    value?: string
    placeholder: string
    invalidFormatText: string
    className?: string
    getError?: (date: Date) => string | undefined
    onDateChange: (date: Date | undefined) => void
}) {
    const { inputFormat } = useCalendarContext()
    const [text, setText] = React.useState(value ?? '')
    const [error, setError] = React.useState<string>()
    const errorId = React.useId()

    React.useEffect(() => {
        setText(value ?? '')
        setError(undefined)
    }, [value])

    const commit = (nextText: string, final: boolean) => {
        const trimmed = nextText.trim()

        if (!trimmed) {
            setError(undefined)
            if (final && value) onDateChange(undefined)
            return
        }

        const date = parseInputDate(trimmed, inputFormat)
        if (!date) {
            setError(final ? invalidFormatText : undefined)
            return
        }

        const nextError = getError?.(date)
        setError(nextError)
        if (!nextError && formatInputDate(date, inputFormat) !== value) {
            onDateChange(date)
        }
    }

    return (
        <div className={className}>
            <TextField
                label={label}
                value={text}
                placeholder={placeholder}
                inputMode='numeric'
                autoComplete='off'
                error={!!error}
                helperText={error}
                aria-invalid={!!error || undefined}
                aria-describedby={errorId}
                onChange={event => {
                    const nextValue = event.target.value
                    setText(nextValue)
                    commit(nextValue, inputFormat.pattern.test(nextValue.trim()))
                }}
                onBlur={() => commit(text, true)}
                onKeyDown={event => {
                    if (event.key === 'Enter') commit(text, true)
                }}
            />
            {/* The visible helper text is not a live region, so announce errors separately. */}
            <span id={errorId} aria-live='polite' className='sr-only'>
                {error}
            </span>
        </div>
    )
}

function CalendarFooter({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot='calendar-footer'
            className={cn('flex w-full items-start justify-end gap-2 px-3 pt-1 pb-2', className)}
            {...props}
        />
    )
}

type CalendarActionButtonProps = React.ComponentProps<typeof Button> & {
    action?: () => void
    dataSlot: string
}

function CalendarActionButton({
    action,
    asChild = false,
    children,
    className,
    dataSlot,
    disabled,
    icon,
    onClick,
    size = 'sm',
    square,
    type = 'button',
    variant = 'text',
    ...props
}: CalendarActionButtonProps) {
    const handleClick: React.MouseEventHandler<HTMLButtonElement> = event => {
        if (disabled) {
            event.preventDefault()
            return
        }

        onClick?.(event)
        if (event.defaultPrevented) return

        action?.()
    }

    if (asChild) {
        const slotButtonProps = { type } satisfies Pick<React.ComponentProps<'button'>, 'type'>
        const slotDisabledProps = disabled
            ? ({ disabled } satisfies Pick<React.ComponentProps<'button'>, 'disabled'>)
            : {}

        return (
            <Slot
                data-slot={dataSlot}
                data-disabled={disabled || undefined}
                aria-disabled={disabled || undefined}
                className={className}
                onClick={handleClick}
                {...slotButtonProps}
                {...slotDisabledProps}
                {...props}
            >
                {children}
            </Slot>
        )
    }

    return (
        <Button
            type={type}
            variant={variant}
            size={size}
            square={square}
            icon={icon}
            data-slot={dataSlot}
            className={className}
            disabled={disabled}
            onClick={handleClick}
            {...props}
        >
            {children}
        </Button>
    )
}

function CalendarClear({
    children,
    className,
    onClear,
    onClick,
    ...props
}: React.ComponentProps<typeof Button> & {
    onClear?: () => void
}) {
    const { clear } = useCalendarContext()

    return (
        <CalendarActionButton
            dataSlot='calendar-clear'
            className={cn('mr-auto', className)}
            onClick={onClick}
            action={() => {
                clear()
                onClear?.()
            }}
            {...props}
        >
            {children}
        </CalendarActionButton>
    )
}

function CalendarToday({
    children,
    className,
    disabled,
    onToday,
    onClick,
    ...props
}: React.ComponentProps<typeof Button> & {
    onToday?: () => void
}) {
    const { dateLib, isDateDisabled, selectToday } = useCalendarContext()
    const isTodayDisabled = isDateDisabled(dateLib.today())

    return (
        <CalendarActionButton
            dataSlot='calendar-today'
            className={cn('mr-auto', className)}
            disabled={disabled || isTodayDisabled}
            onClick={onClick}
            action={() => {
                selectToday()
                onToday?.()
            }}
            {...props}
        >
            {children}
        </CalendarActionButton>
    )
}

function CalendarCancel({
    children,
    onCancel,
    onClick,
    ...props
}: React.ComponentProps<typeof Button> & {
    onCancel?: () => void
}) {
    return (
        <CalendarActionButton
            dataSlot='calendar-cancel'
            onClick={onClick}
            action={() => {
                onCancel?.()
            }}
            {...props}
        >
            {children}
        </CalendarActionButton>
    )
}

function CalendarConfirm({
    children,
    onConfirm,
    onClick,
    ...props
}: React.ComponentProps<typeof Button> & {
    onConfirm?: () => void
}) {
    return (
        <CalendarActionButton
            dataSlot='calendar-confirm'
            onClick={onClick}
            action={() => {
                onConfirm?.()
            }}
            {...props}
        >
            {children}
        </CalendarActionButton>
    )
}

// MD3 Expressive standard icon button: on press the round shape springs to its pressed shape (8px).
function CalendarIconButton({
    label,
    className,
    children,
    ...props
}: React.ComponentProps<'button'> & {
    label: string
}) {
    return (
        <Button
            type='button'
            variant='standard'
            size='sm'
            icon
            aria-label={label}
            className={cn(
                'active:rounded-lg',
                'transition-[border-radius] duration-400 ease-(--calendar-spring) motion-reduce:transition-none',
                FOCUS_RING,
                className,
            )}
            {...props}
        >
            {children}
        </Button>
    )
}

function CalendarMenuButton({
    children,
    className,
    expanded = false,
    viewToggle,
    ...props
}: React.ComponentProps<'button'> & {
    expanded?: boolean
    viewToggle?: CalendarView
}) {
    const { panelId } = useCalendarContext()

    return (
        <Button
            type='button'
            variant='standard'
            size='sm'
            data-calendar-view-toggle={viewToggle}
            aria-haspopup='listbox'
            aria-expanded={expanded}
            aria-controls={expanded ? panelId : undefined}
            className={cn(
                'gap-2 pr-1 pl-2 active:rounded-lg',
                'transition-[border-radius] duration-400 ease-(--calendar-spring) motion-reduce:transition-none',
                FOCUS_RING,
                className,
            )}
            {...props}
        >
            <span>{children}</span>
            <ArrowDropDownIcon
                className={cn(
                    'size-4.5 transition-transform duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
                    expanded && 'rotate-180',
                )}
            />
        </Button>
    )
}

function getWeekdayLabels(
    dateLib: DateLib,
    dateLibOptions: CalendarDateLibOptions,
    dayPickerProps: CalendarDayPickerOptions,
) {
    const referenceToday = dayPickerProps.today ?? dateLib.today()
    const start = dayPickerProps.broadcastCalendar
        ? dateLib.startOfBroadcastWeek(referenceToday, dateLib)
        : dayPickerProps.ISOWeek
          ? dateLib.startOfISOWeek(referenceToday)
          : dateLib.startOfWeek(referenceToday)
    const weekdays = Array.from({ length: 7 }, (_, index) => dateLib.addDays(start, index))
    const formatWeekday = dayPickerProps.formatters?.formatWeekdayName ?? formatWeekdayName

    return weekdays.map(weekday => formatWeekday(weekday, dateLibOptions, dateLib))
}

function getMonthLabels(dateLib: DateLib, formatters: DayPickerProps['formatters'] | undefined, year: number) {
    const formatMonth = formatters?.formatMonthDropdown ?? formatMonthDropdown

    return Array.from({ length: 12 }, (_, index) => formatMonth(dateLib.newDate(year, index, 1), dateLib))
}

function formatHeaderLabel(
    value: CalendarSelectionValue,
    isRange: boolean,
    isInputMode: boolean,
    dateLib: DateLib,
    t: CalendarTranslations,
) {
    if (isRange) {
        return formatRangeHeaderLabel(isDateRangeValue(value) ? value : undefined, isInputMode, dateLib, t)
    }

    if (isDate(value)) return dateLib.format(value, 'EEE, MMM d')
    return isInputMode ? t.enterDate : t.selectDate
}

function formatRangeHeaderLabel(
    range: DateRange | undefined,
    isInputMode: boolean,
    dateLib: DateLib,
    t: CalendarTranslations,
) {
    if (!range?.from && !range?.to) return isInputMode ? t.enterDates : t.selectDates
    if (range.from && !range.to) return formatShortHeaderDate(range.from, dateLib)
    if (!range.from && range.to) return formatShortHeaderDate(range.to, dateLib)
    if (range.from && range.to && dateLib.isSameDay(range.from, range.to)) return formatShortHeaderDate(range.from, dateLib)
    return `${formatShortHeaderDate(range.from, dateLib)} - ${formatShortHeaderDate(range.to, dateLib)}`
}

function formatShortHeaderDate(date: Date | undefined, dateLib: DateLib) {
    if (!date) return ''

    return dateLib.format(date, 'MMM d')
}

function formatMonthYear(
    date: Date,
    dateLib: DateLib,
    dateLibOptions: CalendarDateLibOptions,
    formatters?: DayPickerProps['formatters'],
) {
    const formatMonthCaption = formatters?.formatCaption ?? formatters?.formatMonthCaption ?? formatCaption

    return formatMonthCaption(date, dateLibOptions, dateLib)
}

function formatMonthName(
    date: Date,
    dateLib: DateLib,
    width: 'short' | 'long' = 'long',
    formatters?: DayPickerProps['formatters'],
) {
    if (width === 'long') {
        const formatMonth = formatters?.formatMonthDropdown ?? formatMonthDropdown
        return formatMonth(date, dateLib)
    }

    return dateLib.format(date, 'LLL')
}

function formatYear(year: number, dateLib: DateLib, formatters?: DayPickerProps['formatters']) {
    const formatYear = formatters?.formatYearDropdown ?? formatters?.formatYearCaption ?? formatYearDropdown

    return formatYear(dateLib.newDate(year, 0, 1), dateLib)
}

function formatDataDay(date: Date, dateLib: DateLib) {
    return dateLib.format(date, 'P')
}

function getDateLibOptions(options: CalendarDayPickerOptions): CalendarDateLibOptions {
    return {
        locale: getDateLibLocale(options.locale),
        weekStartsOn: options.weekStartsOn,
        firstWeekContainsDate: options.firstWeekContainsDate,
        useAdditionalWeekYearTokens: options.useAdditionalWeekYearTokens,
        useAdditionalDayOfYearTokens: options.useAdditionalDayOfYearTokens,
        timeZone: options.timeZone,
        numerals: options.numerals,
    }
}

function getDateLibLocale(locale: CalendarDayPickerOptions['locale']): CalendarDateLibOptions['locale'] {
    if (!locale) return undefined

    return {
        ...defaultLocale,
        ...locale,
        code: locale.code ?? defaultLocale.code,
    } as CalendarDateLibOptions['locale']
}

// Field order and separator come from the locale's short date pattern (en-US `MM/dd/yyyy`, de `dd.MM.y`,
// zh-CN `yy-MM-dd`); the year is always typed with four digits.
function getInputDateFormat(locale: CalendarDateLibOptions['locale']): InputDateFormat {
    const source = locale?.formatLong?.date({ width: 'short' }) ?? 'MM/dd/yyyy'
    const tokens = (source.match(/[dMy]/g) ?? []) as InputDateToken[]
    const order = tokens.filter((token, index) => tokens.indexOf(token) === index)
    const resolvedOrder: InputDateToken[] = order.length === 3 ? order : ['M', 'd', 'y']
    const separator = source.match(/[^dMy']/)?.[0] ?? '/'
    const escapedSeparator = separator.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')

    return {
        order: resolvedOrder,
        separator,
        placeholder: resolvedOrder.map(token => (token === 'y' ? 'yyyy' : token === 'M' ? 'mm' : 'dd')).join(separator),
        pattern: new RegExp(
            `^${resolvedOrder.map(token => (token === 'y' ? '\\d{4}' : '\\d{2}')).join(escapedSeparator)}$`,
        ),
    }
}

function formatInvalidFormatText(t: CalendarTranslations, placeholder: string) {
    return t.invalidFormat.replace('{format}', placeholder)
}

function formatInputDate(date: Date | undefined, format: InputDateFormat) {
    if (!date) return ''

    const parts: Record<InputDateToken, string> = {
        d: String(date.getDate()).padStart(2, '0'),
        M: String(date.getMonth() + 1).padStart(2, '0'),
        y: String(date.getFullYear()).padStart(4, '0'),
    }
    return format.order.map(token => parts[token]).join(format.separator)
}

function parseInputDate(value: string, format: InputDateFormat) {
    const parts = value.trim().split(/\D+/)
    if (parts.length !== 3 || parts.some(part => !part)) return undefined

    const values: Partial<Record<InputDateToken, string>> = {}
    format.order.forEach((token, index) => {
        values[token] = parts[index]
    })
    if (values.y?.length !== 4 || (values.M?.length ?? 0) > 2 || (values.d?.length ?? 0) > 2) return undefined

    const month = Number(values.M)
    const day = Number(values.d)
    const year = Number(values.y)
    const date = new Date(year, month - 1, day)

    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
        return undefined
    }

    return date
}

function startOfMonth(date: Date) {
    return new Date(date.getFullYear(), date.getMonth(), 1)
}

function addCalendarMonths(date: Date, amount: number) {
    return startOfMonth(new Date(date.getFullYear(), date.getMonth() + amount, 1))
}

function getMonthDistance(start: Date, end: Date) {
    return getMonthIndex(end) - getMonthIndex(start)
}

function getMonthIndex(date: Date) {
    return date.getFullYear() * 12 + date.getMonth()
}

function getRangePickerBounds(range: DateRange | undefined, today: Date): RangePickerBounds {
    let startDate = getRangePickerFocusDate(range, today)
    let endDate = range?.to ?? range?.from ?? today

    if (startDate.getTime() > endDate.getTime()) {
        ;[startDate, endDate] = [endDate, startDate]
    }

    return {
        startMonth: addCalendarMonths(startDate, -RANGE_PICKER_BOUNDARY_MONTHS),
        endMonth: addCalendarMonths(endDate, RANGE_PICKER_BOUNDARY_MONTHS),
    }
}

function getRangePickerFocusDate(range: DateRange | undefined, today: Date) {
    return range?.from ?? range?.to ?? today
}

function isSameRangePickerBounds(bounds: RangePickerBounds, otherBounds: RangePickerBounds) {
    return (
        isSameCalendarMonth(bounds.startMonth, otherBounds.startMonth) &&
        isSameCalendarMonth(bounds.endMonth, otherBounds.endMonth)
    )
}

function getCenteredScrollTop(scrollArea: HTMLElement, target: HTMLElement) {
    const scrollAreaRect = scrollArea.getBoundingClientRect()
    const targetRect = target.getBoundingClientRect()
    const targetTop = targetRect.top - scrollAreaRect.top + scrollArea.scrollTop
    const targetCenter = targetTop + target.offsetHeight / 2
    const visibleHeight = scrollArea.clientHeight - RANGE_PICKER_WEEKDAY_HEIGHT
    const desiredCenter = RANGE_PICKER_WEEKDAY_HEIGHT + visibleHeight / 2
    const maxScrollTop = scrollArea.scrollHeight - scrollArea.clientHeight

    return Math.max(0, Math.min(targetCenter - desiredCenter, maxScrollTop))
}

function formatMonthKey(date: Date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

function isSameCalendarMonth(date: Date, otherDate: Date) {
    return date.getFullYear() === otherDate.getFullYear() && date.getMonth() === otherDate.getMonth()
}

function getYearRange(
    options: Pick<CalendarProps, 'startMonth' | 'endMonth' | 'fromYear' | 'toYear'>,
    displayMonth: Date,
): YearRange {
    let start = options.startMonth?.getFullYear() ?? options.fromYear ?? DEFAULT_START_YEAR
    let end = options.endMonth?.getFullYear() ?? options.toYear ?? DEFAULT_END_YEAR
    const displayedYear = displayMonth.getFullYear()

    if (start > end) {
        ;[start, end] = [end, start]
    }

    return {
        start: Math.min(start, displayedYear),
        end: Math.max(end, displayedYear),
    }
}

function getYears(range: YearRange) {
    return Array.from({ length: range.end - range.start + 1 }, (_, index) => range.start + index)
}

function isCalendarDateDisabled(
    date: Date | undefined,
    disabled: CalendarDayPickerOptions['disabled'],
    dateLib: DateLib,
) {
    if (!date || !disabled) return false

    return dateMatchModifiers(date, disabled, dateLib)
}

function isCalendarDateOutOfBounds(
    date: Date,
    options: Pick<CalendarProps, 'startMonth' | 'endMonth' | 'fromYear' | 'toYear'>,
) {
    const monthIndex = getMonthIndex(date)
    const year = date.getFullYear()

    if (options.startMonth && monthIndex < getMonthIndex(options.startMonth)) return true
    if (options.endMonth && monthIndex > getMonthIndex(options.endMonth)) return true
    if (options.fromYear !== undefined && year < options.fromYear) return true
    if (options.toYear !== undefined && year > options.toYear) return true

    return false
}

function isCalendarRangeDisabled(
    range: DateRange | undefined,
    disabled: CalendarDayPickerOptions['disabled'],
    dateLib: DateLib,
    excludeDisabled: boolean,
) {
    if (!range || !disabled) return false
    if (isCalendarDateDisabled(range.from, disabled, dateLib)) return true
    if (isCalendarDateDisabled(range.to, disabled, dateLib)) return true
    if (!excludeDisabled || !range.from || !range.to) return false

    return rangeContainsModifiers(getOrderedDateRange(range.from, range.to), disabled, dateLib)
}

// MD3 range selection (Compose `DateRangePicker`): with no range or a complete one, a click starts a new range;
// with only a start, a click on or after it sets the end and a click before it moves the start.
// Day Picker's default instead keeps adjusting a complete range, which always moves the end for clicks inside it.
function getNextRangeSelection(
    date: Date,
    range: DateRange | undefined,
    options: CalendarDayPickerOptions,
    dateLib: DateLib,
): DateRange {
    const from = range?.from
    if (!from || range?.to || dateLib.differenceInCalendarDays(date, from) < 0) {
        return { from: date, to: undefined }
    }

    const nights = dateLib.differenceInCalendarDays(date, from)
    const min = 'min' in options && typeof options.min === 'number' ? options.min : 0
    const max = 'max' in options && typeof options.max === 'number' ? options.max : 0
    if ((max > 0 && nights > max) || (min > 1 && nights < min)) {
        return { from: date, to: undefined }
    }

    return { from, to: date }
}

function getRangeExcludeDisabled(options: CalendarDayPickerOptions) {
    return 'excludeDisabled' in options && !!options.excludeDisabled
}

function getOrderedDateRange(from: Date, to: Date) {
    return from.getTime() <= to.getTime() ? { from, to } : { from: to, to: from }
}

function getSelectedMonth(selected?: Date | DateRange) {
    if (isDate(selected)) return selected
    if (isDateRangeValue(selected)) return selected.from ?? selected.to
    return undefined
}

function isDate(value: unknown): value is Date {
    return value instanceof Date
}

function isDateRangeValue(value: unknown): value is DateRange {
    return !!value && typeof value === 'object' && ('from' in value || 'to' in value)
}

export {
    Calendar,
    CalendarHeader,
    CalendarCompactPicker,
    CalendarInputPicker,
    CalendarRangePicker,
    CalendarRangeInputPicker,
    CalendarPicker,
    CalendarFooter,
    CalendarClear,
    CalendarToday,
    CalendarCancel,
    CalendarConfirm,
    type CalendarProps,
    type CalendarSelectionValue,
    type CalendarTranslations,
    type CalendarView,
}

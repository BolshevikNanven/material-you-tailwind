import { Toggle } from '@/components/ui/toggle'

export function ToggleVariantsDemo() {
    return (
        <div className='flex flex-wrap items-center justify-center gap-4'>
            <Toggle defaultPressed>Filled</Toggle>
            <Toggle variant='tonal' defaultPressed>
                Tonal
            </Toggle>
            <Toggle variant='outline' defaultPressed>
                Outlined
            </Toggle>
            <Toggle variant='elevated' defaultPressed>
                Elevated
            </Toggle>
            <Toggle variant='standard' defaultPressed>
                Standard
            </Toggle>
        </div>
    )
}

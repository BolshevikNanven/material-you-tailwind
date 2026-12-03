import { Toggle } from '@/components/ui/toggle'

export function ToggleDisabledDemo() {
    return (
        <div className='flex flex-wrap items-center justify-center gap-4'>
            <Toggle disabled>Filled</Toggle>
            <Toggle variant='outline' disabled>
                Outlined
            </Toggle>
            <Toggle disabled defaultPressed>
                Selected
            </Toggle>
        </div>
    )
}

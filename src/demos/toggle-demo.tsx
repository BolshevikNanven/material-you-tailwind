import { Toggle } from '@/components/ui/toggle'

export function ToggleDemo() {
    return (
        <div className='flex flex-wrap items-center gap-4'>
            <Toggle size='lg' square>
                <i className='icon-[material-symbols--stars-outline-rounded]' />
                Label
            </Toggle>
        </div>
    )
}

import { Toggle } from '@/components/ui/toggle'

export function ToggleShapeDemo() {
    return (
        <div className='flex flex-wrap items-center justify-center gap-4'>
            <Toggle>Round</Toggle>
            <Toggle square>Square</Toggle>
            <Toggle size='lg'>Round</Toggle>
            <Toggle size='lg' square>
                Square
            </Toggle>
        </div>
    )
}

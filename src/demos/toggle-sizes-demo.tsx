import { Toggle } from '@/components/ui/toggle'

export function ToggleSizesDemo() {
    return (
        <div className='flex flex-wrap items-center justify-center gap-4'>
            <Toggle size='xs'>Extra small</Toggle>
            <Toggle size='sm'>Small</Toggle>
            <Toggle size='md'>Medium</Toggle>
            <Toggle size='lg'>Large</Toggle>
        </div>
    )
}

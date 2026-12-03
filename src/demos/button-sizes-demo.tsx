import { Button } from '@/components/ui/button'

export function ButtonSizesDemo() {
    return (
        <div className='flex flex-wrap items-center justify-center gap-4'>
            <Button size='xs'>Extra small</Button>
            <Button size='sm'>Small</Button>
            <Button size='md'>Medium</Button>
            <Button size='lg'>Large</Button>
        </div>
    )
}

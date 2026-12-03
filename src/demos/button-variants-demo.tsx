import { Button } from '@/components/ui/button'

export function ButtonVariantsDemo() {
    return (
        <div className='flex flex-wrap items-center justify-center gap-4'>
            <Button>Filled</Button>
            <Button variant='tonal'>Tonal</Button>
            <Button variant='outline'>Outlined</Button>
            <Button variant='elevated'>Elevated</Button>
            <Button variant='text'>Text</Button>
            <Button variant='standard'>Standard</Button>
        </div>
    )
}

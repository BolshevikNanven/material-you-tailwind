import { Button } from '@/components/ui/button'

export function ButtonShapeDemo() {
    return (
        <div className='flex flex-wrap items-center justify-center gap-4'>
            <Button>Round</Button>
            <Button square>Square</Button>
        </div>
    )
}

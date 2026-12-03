import { Button } from '@/components/ui/button'

export function ButtonIconDemo() {
    return (
        <div className='flex flex-wrap items-center justify-center gap-4'>
            <Button icon aria-label='Add'>
                <i className='icon-[material-symbols--add-rounded]' />
            </Button>
            <Button variant='tonal' icon aria-label='Edit'>
                <i className='icon-[material-symbols--edit-outline-rounded]' />
            </Button>
            <Button variant='outline' icon aria-label='Favorite'>
                <i className='icon-[material-symbols--favorite-outline-rounded]' />
            </Button>
            <Button variant='standard' icon aria-label='More options'>
                <i className='icon-[material-symbols--more-vert]' />
            </Button>
        </div>
    )
}

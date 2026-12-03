import { Button } from '@/components/ui/button'

export function ButtonDisabledDemo() {
    return (
        <div className='flex flex-wrap items-center justify-center gap-4'>
            <Button disabled>Save changes</Button>
            <Button variant='outline' disabled>
                Cancel
            </Button>
            <Button variant='standard' icon disabled aria-label='Delete'>
                <i className='icon-[material-symbols--delete-outline-rounded]' />
            </Button>
        </div>
    )
}

import { Button } from '@/components/ui/button'

export function ButtonWithIconDemo() {
    return (
        <div className='flex flex-wrap items-center justify-center gap-4'>
            <Button>
                <i className='icon-[material-symbols--add-rounded]' />
                Create
            </Button>
            <Button variant='tonal'>
                Continue
                <i className='icon-[material-symbols--arrow-forward-rounded]' />
            </Button>
        </div>
    )
}

import { ButtonGroup } from '@/components/ui/button-group'
import { Button } from '@/components/ui/button'

export function ButtonGroupStandardDemo() {
    return (
        <div className='flex flex-wrap items-center justify-center gap-8'>
            <ButtonGroup>
                <Button variant='tonal'>Cancel</Button>
                <Button variant='tonal'>Save draft</Button>
                <Button>Publish</Button>
            </ButtonGroup>
            <ButtonGroup>
                <Button variant='tonal' icon aria-label='Previous'>
                    <i className='icon-[material-symbols--skip-previous-rounded]' />
                </Button>
                <Button className='w-24' aria-label='Play'>
                    <i className='icon-[material-symbols--play-arrow-rounded] size-6!' />
                </Button>
                <Button variant='tonal' icon aria-label='Next'>
                    <i className='icon-[material-symbols--skip-next-rounded]' />
                </Button>
            </ButtonGroup>
        </div>
    )
}

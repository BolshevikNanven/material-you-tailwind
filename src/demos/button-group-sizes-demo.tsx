import { ButtonGroup } from '@/components/ui/button-group'
import { Button } from '@/components/ui/button'

const sizes = ['xs', 'sm', 'md', 'lg'] as const

export function ButtonGroupSizesDemo() {
    return (
        <div className='flex flex-col items-center gap-6'>
            {sizes.map(size => (
                <ButtonGroup key={size}>
                    <Button size={size} variant='outline' icon aria-label='Undo'>
                        <i className='icon-[material-symbols--undo-rounded]' />
                    </Button>
                    <Button size={size} variant='tonal'>
                        <i className='icon-[material-symbols--edit-outline-rounded]' />
                        Edit
                    </Button>
                    <Button size={size} variant='outline' icon aria-label='Redo'>
                        <i className='icon-[material-symbols--redo-rounded]' />
                    </Button>
                </ButtonGroup>
            ))}
        </div>
    )
}

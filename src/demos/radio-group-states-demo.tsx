import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

export function RadioGroupStatesDemo() {
    return (
        <div className='flex flex-col gap-6'>
            <RadioGroup defaultValue='selected' aria-label='Enabled' className='grid-flow-col gap-6'>
                <RadioGroupItem value='unselected' aria-label='Unselected' />
                <RadioGroupItem value='selected' aria-label='Selected' />
            </RadioGroup>
            <RadioGroup defaultValue='selected' aria-label='Disabled' disabled className='grid-flow-col gap-6'>
                <RadioGroupItem value='unselected' aria-label='Disabled unselected' />
                <RadioGroupItem value='selected' aria-label='Disabled selected' />
            </RadioGroup>
        </div>
    )
}

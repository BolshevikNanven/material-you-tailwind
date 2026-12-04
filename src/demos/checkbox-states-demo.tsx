import { Checkbox } from '@/components/ui/checkbox'

export function CheckboxStatesDemo() {
    return (
        <div className='grid grid-cols-3 place-items-center gap-6'>
            <Checkbox aria-label='Unchecked' />
            <Checkbox aria-label='Checked' defaultChecked />
            <Checkbox aria-label='Indeterminate' defaultChecked='indeterminate' />
            <Checkbox aria-label='Disabled unchecked' disabled />
            <Checkbox aria-label='Disabled checked' disabled defaultChecked />
            <Checkbox aria-label='Disabled indeterminate' disabled defaultChecked='indeterminate' />
        </div>
    )
}

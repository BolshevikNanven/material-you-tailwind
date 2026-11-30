import { ButtonGroup } from '@/components/ui/button-group'
import { Toggle } from '@/components/ui/toggle'

export function ButtonGroupShapeDemo() {
    return (
        <div className='flex flex-col items-center gap-6'>
            <ButtonGroup>
                <Toggle icon aria-label='Wi-Fi' defaultPressed>
                    <i className='icon-[material-symbols--android-wifi-3-bar-rounded]' />
                </Toggle>
                <Toggle icon aria-label='Bluetooth'>
                    <i className='icon-[material-symbols--bluetooth-rounded]' />
                </Toggle>
                <Toggle icon aria-label='Do not disturb'>
                    <i className='icon-[material-symbols--do-not-disturb-on-outline-rounded]' />
                </Toggle>
                <Toggle icon aria-label='Flashlight'>
                    <i className='icon-[material-symbols--flashlight-on-outline-rounded]' />
                </Toggle>
            </ButtonGroup>
            <ButtonGroup>
                <Toggle square icon aria-label='Wi-Fi' defaultPressed>
                    <i className='icon-[material-symbols--android-wifi-3-bar-rounded]' />
                </Toggle>
                <Toggle square icon aria-label='Bluetooth'>
                    <i className='icon-[material-symbols--bluetooth-rounded]' />
                </Toggle>
                <Toggle square icon aria-label='Do not disturb'>
                    <i className='icon-[material-symbols--do-not-disturb-on-outline-rounded]' />
                </Toggle>
                <Toggle square icon aria-label='Flashlight'>
                    <i className='icon-[material-symbols--flashlight-on-outline-rounded]' />
                </Toggle>
            </ButtonGroup>
        </div>
    )
}

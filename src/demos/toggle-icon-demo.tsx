import { Toggle } from '@/components/ui/toggle'

export function ToggleIconDemo() {
    return (
        <div className='flex flex-wrap items-center justify-center gap-4'>
            <Toggle icon aria-label='Favorite'>
                <i data-toggle-icon='off' className='icon-[material-symbols--favorite-outline-rounded]' />
                <i data-toggle-icon='on' className='icon-[material-symbols--favorite-rounded]' />
            </Toggle>
            <Toggle icon variant='tonal' aria-label='Bookmark'>
                <i data-toggle-icon='off' className='icon-[material-symbols--bookmark-outline-rounded]' />
                <i data-toggle-icon='on' className='icon-[material-symbols--bookmark-rounded]' />
            </Toggle>
            <Toggle icon variant='outline' aria-label='Star'>
                <i data-toggle-icon='off' className='icon-[material-symbols--star-outline-rounded]' />
                <i data-toggle-icon='on' className='icon-[material-symbols--star-rounded]' />
            </Toggle>
            <Toggle icon variant='standard' aria-label='Notifications'>
                <i data-toggle-icon='off' className='icon-[material-symbols--notifications-outline-rounded]' />
                <i data-toggle-icon='on' className='icon-[material-symbols--notifications-rounded]' />
            </Toggle>
        </div>
    )
}

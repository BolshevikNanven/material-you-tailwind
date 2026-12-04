'use client'

import React from 'react'
import { Badge } from '@/components/ui/badge'
import {
    NavigationRail,
    NavigationRailContent,
    NavigationRailItem,
    NavigationRailMenu,
    NavigationRailTrigger,
} from '@/components/ui/navigation-rail'

const destinations = [
    {
        label: 'Inbox',
        icon: 'icon-[material-symbols--inbox-outline-rounded]',
        activeIcon: 'icon-[material-symbols--inbox-rounded]',
        badge: <Badge>3</Badge>,
    },
    {
        label: 'Chat',
        icon: 'icon-[material-symbols--chat-outline-rounded]',
        activeIcon: 'icon-[material-symbols--chat-rounded]',
        badge: <Badge size='sm' />,
    },
    {
        label: 'Saved',
        icon: 'icon-[material-symbols--bookmark-outline-rounded]',
        activeIcon: 'icon-[material-symbols--bookmark-rounded]',
    },
]

export function NavigationRailDemo() {
    const [active, setActive] = React.useState('Inbox')

    return (
        <div className='flex w-full flex-col gap-4'>
            <div className='relative flex w-full shrink-0 overflow-hidden rounded-3xl border-4'>
                <NavigationRail contained variant='modal'>
                    <NavigationRailContent className='bg-surface-container pb-32'>
                        <NavigationRailMenu>
                            <NavigationRailTrigger />
                        </NavigationRailMenu>
                        {destinations.map(d => (
                            <NavigationRailItem
                                key={d.label}
                                active={active === d.label}
                                icon={<i className={d.icon} />}
                                activeIcon={<i className={d.activeIcon} />}
                                badge={d.badge}
                                onClick={() => setActive(d.label)}
                            >
                                {d.label}
                            </NavigationRailItem>
                        ))}
                    </NavigationRailContent>
                </NavigationRail>
            </div>
        </div>
    )
}

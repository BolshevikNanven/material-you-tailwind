'use client'

import { Badge } from '@/components/ui/badge'
import { NavigationBar, NavigationBarItem } from '@/components/ui/navigation-bar'
import React from 'react'

const destinations = [
    {
        label: 'Home',
        icon: 'icon-[material-symbols--home-outline-rounded]',
        activeIcon: 'icon-[material-symbols--home-rounded]',
    },
    {
        label: 'Inbox',
        icon: 'icon-[material-symbols--mail-outline-rounded]',
        activeIcon: 'icon-[material-symbols--mail-rounded]',
        badge: <Badge>3</Badge>,
    },
    {
        label: 'Saved',
        icon: 'icon-[material-symbols--bookmark-outline-rounded]',
        activeIcon: 'icon-[material-symbols--bookmark-rounded]',
        badge: <Badge size='sm' />,
    },
    {
        label: 'Profile',
        icon: 'icon-[material-symbols--person-outline-rounded]',
        activeIcon: 'icon-[material-symbols--person-rounded]',
    },
]

export function NavigationBarDemo() {
    const [active, setActive] = React.useState('Home')

    const items = destinations.map(d => (
        <NavigationBarItem
            key={d.label}
            active={active === d.label}
            icon={<i className={d.icon} />}
            activeIcon={<i className={d.activeIcon} />}
            badge={d.badge}
            onClick={() => setActive(d.label)}
        >
            {d.label}
        </NavigationBarItem>
    ))

    return (
        <div className='mb-6 flex w-full flex-col items-center gap-6'>
            <NavigationBar className='w-[360px]'>{items}</NavigationBar>
            <NavigationBar layout='horizontal' className='w-full'>
                {items}
            </NavigationBar>
        </div>
    )
}

'use client'

import React from 'react'
import {
    NavigationRail,
    NavigationRailContent,
    NavigationRailItem,
    NavigationRailMenu,
    NavigationRailTrigger,
} from '@/components/ui/navigation-rail'

const destinations = [
    {
        label: 'Home',
        icon: 'icon-[material-symbols--home-outline-rounded]',
        activeIcon: 'icon-[material-symbols--home-rounded]',
    },
    {
        label: 'Explore',
        icon: 'icon-[material-symbols--explore-outline-rounded]',
        activeIcon: 'icon-[material-symbols--explore-rounded]',
    },
    {
        label: 'Settings',
        icon: 'icon-[material-symbols--settings-outline-rounded]',
        activeIcon: 'icon-[material-symbols--settings-rounded]',
    },
]

export function NavigationRailPersistentDemo() {
    const [active, setActive] = React.useState('Home')

    return (
        <div className='flex h-80 w-full overflow-hidden rounded-3xl border-4'>
            <NavigationRail>
                <NavigationRailContent className='bg-surface-container'>
                    <NavigationRailMenu>
                        <NavigationRailTrigger />
                    </NavigationRailMenu>
                    {destinations.map(d => (
                        <NavigationRailItem
                            key={d.label}
                            active={active === d.label}
                            icon={<i className={d.icon} />}
                            activeIcon={<i className={d.activeIcon} />}
                            onClick={() => setActive(d.label)}
                        >
                            {d.label}
                        </NavigationRailItem>
                    ))}
                </NavigationRailContent>
            </NavigationRail>
            <div className='flex-1' />
        </div>
    )
}

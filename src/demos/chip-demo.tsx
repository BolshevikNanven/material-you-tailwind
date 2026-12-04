'use client'

import { Chip } from '@/components/ui/chip'
import { useState } from 'react'

export function ChipDemo() {
    const [selected, setSelected] = useState(true)
    const [tags, setTags] = useState(['Input chip', 'Removable'])

    return (
        <div className='flex flex-col gap-6'>
            <div className='flex flex-wrap items-center gap-4'>
                <Chip variant='assist' leadingIcon={<i className='icon-[material-symbols--favorite-outline-rounded]' />}>
                    Assist chip
                </Chip>
                <Chip variant='assist' leadingIcon={<i className='icon-[material-symbols--favorite-outline-rounded]' />} elevated>
                    Elevated assist
                </Chip>
                <Chip variant='filter' selected={selected} onClick={() => setSelected(prev => !prev)}>
                    Filter chip
                </Chip>
                {tags.map(tag => (
                    <Chip
                        key={tag}
                        variant='input'
                        removeLabel={`Remove ${tag}`}
                        onRemove={() => setTags(prev => prev.filter(item => item !== tag))}
                    >
                        {tag}
                    </Chip>
                ))}
                <Chip variant='suggestion'>Suggestion chip</Chip>
            </div>
            <div className='flex flex-wrap items-center gap-4'>
                <Chip variant='assist' disabled leadingIcon={<i className='icon-[material-symbols--favorite-outline-rounded]' />}>
                    Disabled
                </Chip>
                <Chip variant='assist' elevated disabled>
                    Disabled elevated
                </Chip>
                <Chip variant='filter' selected disabled>
                    Disabled selected
                </Chip>
                <Chip variant='input' disabled onRemove={() => {}}>
                    Disabled input
                </Chip>
            </div>
        </div>
    )
}

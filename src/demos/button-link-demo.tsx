import Link from 'next/link'
import { Button } from '@/components/ui/button'

export function ButtonLinkDemo() {
    return (
        <Button variant='outline' asChild>
            <Link href='/docs/installation'>
                Get started
                <i className='icon-[material-symbols--arrow-forward-rounded]' />
            </Link>
        </Button>
    )
}

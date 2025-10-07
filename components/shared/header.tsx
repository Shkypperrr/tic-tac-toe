import { Button } from '@/components/ui'
import { cn } from '@/lib/utils'
import React from 'react'
import Image from 'next/image'
import { Profile } from './profile'
import { ArrowDownIcon } from './arrow-down-icon'

interface Props {
	className?: string
}

export const Header: React.FC<Props> = ({ className }) => {
	return (
		<header className={cn('border-b', className)}>
			<div className='flex h-24 items-center px-8 bg-white shadow-lg'>
				<Image src='/logo/logo.svg' alt='logo' width={120} height={40} />
				<div className='w-px h-8 bg-slate-200 mx-6' />
				<Button className='w-44' variant='primary' size='lg'>
					Грати
				</Button>
				<button className='ml-auto flex items-center gap-2 text-start text-teal-600 '>
					<Profile name='Vysotskyi' rating='1720' />
					<ArrowDownIcon />
				</button>
			</div>
		</header>
	)
}

import React from 'react'
import { cn } from '@/lib/utils'
import Image from 'next/image'

interface Props {
	className?: string
	name: string
	rating: string
}

export const Profile: React.FC<Props> = ({ className, name, rating }) => {
	return (
		<div
			className={cn(
				'flex items-center gap-2 text-start text-teal-600',
				className
			)}
		>
			<Image
				src='/avatar/avatar.png'
				width={48}
				height={48}
				alt='avatar'
				unoptimized
			/>
			<div className='overflow-hidden'>
				<div className=' text-lg leading-tight truncate'>{name}</div>
				<div className='text-slate-400 text-xs leading-tight'>
					Рейтинг: {rating}
				</div>
			</div>
		</div>
	)
}

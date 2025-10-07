import React from 'react'

interface CardProps {
	title: string
	description: string
}

export const PlayerCard: React.FC<CardProps> = ({ title, description }) => {
	return (
		<div className='border rounded-lg p-4 shadow hover:shadow-lg transition cursor-pointer'>
			<h2 className='text-lg font-semibold'>{title}</h2>
			<p className='text-sm text-gray-500'>{description}</p>
		</div>
	)
}

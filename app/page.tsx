'use client'

import { useState } from 'react'
import Link from 'next/link'
import { PlayerCard, PlayerSelect } from '@/components/shared'

const sizes = [12, 16, 20, 24]

export default function HomePage() {
	const [players, setPlayers] = useState('2')

	return (
		<div className='grid gap-6 mt-30 mx-40'>
			<div className='flex items-center justify-between'>
				<h1 className='text-2xl font-bold'>Виберіть режим</h1>
				<PlayerSelect value={players} onChange={setPlayers} />
			</div>

			<div className='grid grid-cols-2 gap-4'>
				{sizes.map(size => (
					<Link key={size} href={`/game/${size}?players=${players}`}>
						<PlayerCard
							title={`${size}x${size}`}
							description={`Гравців: ${players}`}
						/>
					</Link>
				))}
			</div>
		</div>
	)
}

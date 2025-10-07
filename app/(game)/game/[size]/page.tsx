'use client'

import { useParams, useSearchParams } from 'next/navigation'
import { Game } from '@/components/shared/game'

export default function GameSizePage() {
	const params = useParams()
	const searchParams = useSearchParams()

	if (!params?.size) return null

	const fieldSize = Array.isArray(params.size)
		? parseInt(params.size[0], 10)
		: parseInt(params.size, 10)
	if (isNaN(fieldSize)) return null

	const playersCountStr = searchParams.get('players') || '2'
	const playersCount = parseInt(playersCountStr, 10)
	if (isNaN(playersCount)) return null

	return (
		<div className='pt-10 mx-auto w-max'>
			<Game fieldSize={fieldSize} playersCount={playersCount} />
		</div>
	)
}

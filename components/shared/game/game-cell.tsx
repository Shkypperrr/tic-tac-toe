import { GameSymbol } from './game-symbol'
import { memo } from 'react'
import { cn } from '@/lib/utils'

interface GameCellProps {
	onClick: (index: number) => void
	isWinner?: boolean
	disabled?: boolean
	symbol?: string | null
	index: number
}

export const GameCell = memo(function GameCell({
	onClick,
	isWinner,
	disabled,
	symbol,
	index,
}: GameCellProps) {
	return (
		<button
			disabled={disabled}
			onClick={() => onClick(index)}
			className={cn(
				'border border-slate-200 -ml-px -mt-px flex items-center justify-center',
				isWinner && 'bg-orange-600/10'
			)}
		>
			{symbol && <GameSymbol symbol={symbol} className='w-5 h-5' />}
		</button>
	)
})

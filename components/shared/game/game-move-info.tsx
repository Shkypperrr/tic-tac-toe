import { GameSymbol } from './game-symbol'

interface Props {
	currentMove: string
	nextMove: string
}

export const GameMoveInfo: React.FC<Props> = ({ currentMove, nextMove }) => {
	return (
		<>
			<div className='flex items-center gap-1 text-xl leading-tight'>
				Хід: <GameSymbol symbol={currentMove} className='w-5 h-5' />
			</div>
			<div className='flex items-center gap-1 text-xs leading-tight text-slate-400'>
				Наступний: <GameSymbol symbol={nextMove} className='w-3 h-3' />
			</div>
		</>
	)
}

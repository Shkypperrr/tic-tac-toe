import { MOVE_ORDER } from '@/constants/information'
import { GameState, GameSymbol } from '../types/game'

export function getNextMove({
	currentMove,
	playersCount,
	timers,
}: GameState): GameSymbol {
	const sliceMoveOrder = MOVE_ORDER.slice(0, playersCount).filter(
		symbol => timers[symbol as GameSymbol] > 0
	) as GameSymbol[]

	const nextMoveIndex = sliceMoveOrder.indexOf(currentMove) + 1
	return sliceMoveOrder[nextMoveIndex] ?? sliceMoveOrder[0]
}

import { GameState, GameSymbol } from '../types/game'

export function computeWinnerSymbol(
	gameState: GameState,
	{
		winnerSequence,
		nextMove,
	}: { winnerSequence?: number[]; nextMove: GameSymbol }
): GameSymbol | null {
	if (nextMove === gameState.currentMove) {
		return gameState.currentMove
	}
	if (winnerSequence && winnerSequence.length > 0) {
		return gameState.cells[winnerSequence[0]] as GameSymbol
	}
	return null
}

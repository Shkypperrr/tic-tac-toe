import { GameState, GameSymbol } from '../types/game'

export function computePlayerTimer(
	gameState: GameState,
	playerSymbol: GameSymbol
) {
	return {
		timer: gameState.timers[playerSymbol],
		timerStartAt:
			playerSymbol === gameState.currentMove
				? gameState.currentMoveStart
				: undefined,
	}
}

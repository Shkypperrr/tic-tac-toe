import { GAME_SYMBOLS } from '@/constants/information'

export type GameSymbol = (typeof GAME_SYMBOLS)[keyof typeof GAME_SYMBOLS]

export type Cell = GameSymbol | null

export interface GameState {
	cells: Cell[]
	currentMove: GameSymbol
	currentMoveStart: number
	playersCount: number
	timers: Record<GameSymbol, number>
	defaultTimer: number
	fieldSize: number
	isGameOver: boolean
}

export type GameAction =
	| { type: 'cell-click'; index: number; now: number }
	| { type: 'tick'; now: number }
	| { type: 'reset'; now: number }
	| { type: 'game-over' }

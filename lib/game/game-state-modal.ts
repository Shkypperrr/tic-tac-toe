import { GameAction, GameState, GameSymbol } from '../types/game'
import { getNextMove } from './get-next-move'
import { MOVE_ORDER } from '@/constants/information'

export const GAME_STATE_ACTION = {
	CELL_CLICK: 'cell-click',
	TICK: 'tick',
	RESET: 'reset',
	GAME_OVER: 'game-over',
} as const

interface InitOptions {
	playersCount: number
	defaultTimer: number
	currentMoveStart: number
	fieldSize: number
}

export const initGameState = ({
	playersCount,
	defaultTimer,
	currentMoveStart,
	fieldSize,
}: InitOptions): GameState => {
	const fieldSizeNum =
		typeof fieldSize === 'number' ? fieldSize : Number(fieldSize)

	if (isNaN(fieldSizeNum) || fieldSizeNum <= 0) {
		throw new Error(`Invalid fieldSize: ${fieldSize}`)
	}

	return {
		cells: new Array(fieldSizeNum * fieldSizeNum).fill(null),
		currentMove: MOVE_ORDER[0] as GameSymbol,
		currentMoveStart,
		playersCount,
		defaultTimer,
		fieldSize: fieldSizeNum,
		isGameOver: false,
		timers: MOVE_ORDER.reduce<Record<GameSymbol, number>>(
			(timers, symbol, index) => {
				if (index < playersCount) {
					timers[symbol as GameSymbol] = defaultTimer
				}
				return timers
			},
			{}
		),
	}
}

export const gameStateReducer = (
	state: GameState,
	action: GameAction
): GameState => {
	switch (action.type) {
		case GAME_STATE_ACTION.CELL_CLICK: {
			const { index, now } = action
			if (index === undefined || state.cells[index]) return state

			return {
				...state,
				timers: updateTimers(state, now),
				currentMove: getNextMove(state),
				currentMoveStart: now,
				cells: updateCell(state, index),
			}
		}
		case GAME_STATE_ACTION.TICK: {
			const { now } = action
			if (!isTimeOver(state, now)) return state

			return {
				...state,
				timers: updateTimers(state, now),
				currentMove: getNextMove(state),
				currentMoveStart: now,
			}
		}

		case GAME_STATE_ACTION.RESET: {
			return initGameState({
				playersCount: state.playersCount,
				defaultTimer: state.defaultTimer,
				currentMoveStart: Date.now(),
				fieldSize: state.fieldSize,
			})
		}

		case GAME_STATE_ACTION.GAME_OVER: {
			return {
				...state,
				isGameOver: true,
			}
		}

		default:
			return state
	}
}

export function updateTimers(gameState: GameState, now: number) {
	const diff = now - gameState.currentMoveStart
	const timer = gameState.timers[gameState.currentMove]

	return {
		...gameState.timers,
		[gameState.currentMove]: timer - diff,
	}
}

export function updateCell(gameState: GameState, index: number) {
	return gameState.cells.map((cell, i) =>
		i === index ? gameState.currentMove : cell
	)
}

export function isTimeOver(gameState: GameState, now: number) {
	const timer = updateTimers(gameState, now)[gameState.currentMove]
	return timer <= 0
}

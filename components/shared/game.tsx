'use client'

import { PLAYERS } from '@/constants/information'
import {
	computePlayerTimer,
	computerWinner,
	computeWinnerSymbol,
	GAME_STATE_ACTION,
	gameStateReducer,
	getNextMove,
	initGameState,
} from '@/lib/game'
import { useInterval } from '@/lib/timer'
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { GameLayout } from './game/game-layout'
import { BackLink } from './game/back-link'
import { GameInfo } from './game/game-info'
import { GameTitle } from './game/game-title'
import { PlayerInfo } from './game/player-info'
import { GameMoveInfo } from './game/game-move-info'
import { GameCell } from './game/game-cell'
import { GameOverModal } from './game/game-over-modal'

interface Props {
	playersCount: number
	fieldSize: number
	defaultTimer?: number
}

export const Game: React.FC<Props> = ({
	playersCount,
	fieldSize,
	defaultTimer = 60000,
}) => {
	const [gameState, dispatch] = useReducer(
		gameStateReducer,
		{
			playersCount,
			defaultTimer,
			currentMoveStart: Date.now(),
			fieldSize,
		},
		initGameState
	)

	const [isModalOpen, setIsModalOpen] = useState(false)
	const winnerSequence = useMemo(
		() => computerWinner(gameState.cells, 5, gameState.fieldSize),
		[gameState]
	)

	const nextMove = getNextMove(gameState)
	const winnerSymbol = computeWinnerSymbol(gameState, {
		winnerSequence,
		nextMove,
	})

	const winnerPlayer = PLAYERS.find(p => p.symbol === winnerSymbol)

	useInterval(
		1000,
		!winnerPlayer && Object.values(gameState.timers).some(t => t > 0),
		useCallback(() => {
			dispatch({ type: GAME_STATE_ACTION.TICK, now: Date.now() })
		}, [])
	)

	useEffect(() => {
		if (winnerPlayer) {
			setIsModalOpen(true)
		}
	}, [winnerPlayer])

	const handleCellClick = useCallback(
		(index: number) => {
			if (isModalOpen || winnerPlayer) return
			dispatch({ type: GAME_STATE_ACTION.CELL_CLICK, index, now: Date.now() })
		},
		[isModalOpen, winnerPlayer]
	)

	const handleRestart = () => {
		dispatch({ type: GAME_STATE_ACTION.RESET, now: Date.now() })
		setIsModalOpen(false)
	}

	const handleReturn = () => {
		setIsModalOpen(false)
	}

	useEffect(() => {
		const allTimersZero = Object.values(gameState.timers).every(t => t <= 0)
		if (!isModalOpen && (winnerPlayer || allTimersZero)) {
			setIsModalOpen(true)
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [winnerPlayer, gameState.timers])

	const { cells, currentMove } = gameState

	return (
		<>
			<GameLayout
				backLink={<BackLink />}
				title={<GameTitle />}
				fieldSize={fieldSize}
				gameInfo={
					<GameInfo
						isRatingGame
						playersCount={playersCount}
						timeMode={'1 хв на хід'}
					/>
				}
				playersList={PLAYERS.slice(0, playersCount).map((player, index) => {
					const { timer, timerStartAt } = computePlayerTimer(
						gameState,
						player.symbol
					)
					return (
						<PlayerInfo
							key={player.id}
							avatar={player.avatar}
							name={player.name}
							rating={player.rating}
							symbol={player.symbol}
							timer={timer}
							timerStartAt={timerStartAt}
							isRight={index % 2 === 1}
						/>
					)
				})}
				gameMoveInfo={
					<GameMoveInfo currentMove={currentMove} nextMove={nextMove} />
				}
				gameCells={cells.map((cell, index) => (
					<GameCell
						key={index}
						index={index}
						isWinner={winnerSequence?.includes(index)}
						disabled={!!winnerSymbol}
						onClick={handleCellClick}
						symbol={cell}
					/>
				))}
			/>

			<GameOverModal
				isOpen={isModalOpen}
				winnerName={winnerPlayer?.name}
				players={PLAYERS.slice(0, playersCount).map((player, index) => (
					<PlayerInfo
						key={player.id}
						avatar={player.avatar}
						name={player.name}
						rating={player.rating}
						timer={gameState.timers[player.symbol]}
						symbol={player.symbol}
						isRight={index % 2 === 1}
					/>
				))}
				onRestart={handleRestart}
				onReturn={handleReturn}
			/>
		</>
	)
}

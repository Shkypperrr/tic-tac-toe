import React from 'react'

interface Props {
	backLink?: React.ReactNode
	title?: React.ReactNode
	gameInfo?: React.ReactNode
	playersList: React.ReactNode
	gameMoveInfo?: React.ReactNode
	gameCells: React.ReactNode
	actions?: React.ReactNode
	fieldSize: number
}

export const GameLayout: React.FC<Props> = ({
	backLink,
	title,
	gameInfo,
	playersList,
	gameMoveInfo,
	gameCells,
	actions,
	fieldSize,
}) => {
	return (
		<div className='pb-10'>
			<div className='pl-2'>
				{backLink}
				{title}
				{gameInfo}
			</div>

			<div className='mt-4 bg-white rounded-2xl shadow-md px-8 py-4 justify-between grid grid-cols-2 gap-3'>
				{playersList}
			</div>

			<div className='mt-6 bg-white rounded-2xl shadow-md px-8 pt-5 pb-7'>
				<div className='flex gap-3 items-center'>
					<div className='mr-auto'>{gameMoveInfo}</div>
					{actions}
				</div>

				<div className='flex justify-center'>
					<div
						className='grid mt-3 pl-px pt-px'
						style={{
							gridTemplateColumns: `repeat(${fieldSize}, 30px)`,
							gridTemplateRows: `repeat(${fieldSize}, 30px)`,
						}}
					>
						{gameCells}
					</div>
				</div>
			</div>
		</div>
	)
}

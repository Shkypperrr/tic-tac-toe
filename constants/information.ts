export const GAME_SYMBOLS = {
	ZERO: 'zero',
	CROSS: 'cross',
	TRINGLE: 'tringle',
	SQUARE: 'square',
}

export const MOVE_ORDER = [
	GAME_SYMBOLS.CROSS,
	GAME_SYMBOLS.ZERO,
	GAME_SYMBOLS.TRINGLE,
	GAME_SYMBOLS.SQUARE,
]

export const PLAYERS = [
	{
		id: 1,
		name: 'Vysotskyi',
		rating: 1720,
		avatar: '/avatar/avatar.png',
		symbol: GAME_SYMBOLS.CROSS,
	},
	{
		id: 2,
		name: 'VereIntedinglapotur',
		rating: 850,
		avatar: '/avatar/avatar-2.png',
		symbol: GAME_SYMBOLS.ZERO,
	},
	{
		id: 3,
		name: 'Lara',
		rating: 1400,
		avatar: '/avatar/avatar-3.png',
		symbol: GAME_SYMBOLS.TRINGLE,
	},
	{
		id: 4,
		name: 'Стас',
		rating: 760,
		avatar: '/avatar/avatar-4.png',
		symbol: GAME_SYMBOLS.SQUARE,
	},
]

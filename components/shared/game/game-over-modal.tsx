import { Button } from '@/components/ui'
import { UiModal } from '@/components/uikit'

interface Props {
	isOpen: boolean
	winnerName?: string
	players: React.ReactNode
	onRestart: () => void
	onReturn: () => void
}

export const GameOverModal: React.FC<Props> = ({
	isOpen,
	winnerName,
	players,
	onRestart,
	onReturn,
}) => {
	return (
		<UiModal width='md' isOpen={isOpen} onClose={onReturn}>
			<UiModal.Header>Гра завершена!</UiModal.Header>
			<UiModal.Body>
				<div className='text-sm'>
					Переможець: <span className='text-teal-600'>{winnerName ?? '—'}</span>
				</div>
				<div className='justify-between grid grid-cols-2 gap-3 mt-2'>
					{players}
				</div>
			</UiModal.Body>
			<UiModal.Footer>
				<Button size='md' variant='outline' onClick={onReturn}>
					Повернутись
				</Button>
				<Button size='md' variant='primary' onClick={onRestart}>
					Грати знову
				</Button>
			</UiModal.Footer>
		</UiModal>
	)
}

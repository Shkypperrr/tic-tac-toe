import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'

interface PlayerSelectProps {
	value: string
	onChange: (value: string) => void
}

export function PlayerSelect({ value, onChange }: PlayerSelectProps) {
	return (
		<Select value={value} onValueChange={onChange}>
			<SelectTrigger className='w-40 cursor-pointer'>
				<SelectValue placeholder='Виберіть гравців' />
			</SelectTrigger>
			<SelectContent>
				<SelectItem className='cursor-pointer' value='2'>
					2 гравця
				</SelectItem>
				<SelectItem className='cursor-pointer' value='4'>
					4 гравця
				</SelectItem>
			</SelectContent>
		</Select>
	)
}

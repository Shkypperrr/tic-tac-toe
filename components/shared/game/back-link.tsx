import { ArrowLeftIcon } from 'lucide-react'
import Link from 'next/link'

export const BackLink = () => {
	return (
		<Link
			href='/'
			className='flex items-center gap-2 text-xs text-teal-600 leading-tight -mb-0.5'
		>
			<ArrowLeftIcon />
			На головну
		</Link>
	)
}

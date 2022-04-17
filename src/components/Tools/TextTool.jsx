import { useAppContext } from '@/context'

const TextTool = () => {
	const { preview } = useAppContext()
	return <img src={preview} alt='rotate-image' />
}

export default TextTool

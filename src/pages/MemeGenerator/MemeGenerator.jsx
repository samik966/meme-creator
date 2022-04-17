import { useNavigate } from 'react-router-dom'
import { Form, Sidebar } from '@/components'
import './MemeGenerator.scss'
import { useAppContext } from '@/context'
const MemeGenerator = () => {
	const { files, setFiles } = useAppContext()
	const navigate = useNavigate()

	const handleEdit = (imagePos) => {
		navigate('/editor/' + imagePos)
	}
	const handleDelete = (imagePos) => {
		const newFiles = [...files]
		if (imagePos > -1) {
			newFiles.splice(imagePos, 1)
		}
		setFiles(newFiles)
	}
	return (
		<div className='meme-generator'>
			<Form {...{ handleDelete, handleEdit }} />
			<Sidebar />
		</div>
	)
}

export default MemeGenerator

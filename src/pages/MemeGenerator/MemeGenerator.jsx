import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Form, Sidebar } from '@/components'
import './MemeGenerator.scss'
const MemeGenerator = () => {
	const [files, setFiles] = useState([])
	const navigate = useNavigate()

	const handleEdit = (imagePos) => {
		navigate('/editor/' + imagePos)
	}
	const handleDelete = (imagePos) => {
		console.log(imagePos)
		const newFiles = [...files]
		if (imagePos > -1) {
			newFiles.splice(imagePos, 1)
		}
		setFiles(newFiles)
	}
	return (
		<div className='meme-generator'>
			<Form {...{ files, handleDelete, handleEdit }} />
			<Sidebar {...{ files, setFiles }} />
		</div>
	)
}

export default MemeGenerator

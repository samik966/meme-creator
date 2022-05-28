import { createContext, useRef, useState, useContext } from 'react'
import { downloadLink, htmlToImage } from '@/utils'
import { useNavigate } from 'react-router-dom'

const AppContext = createContext()
export const AppContextProvider = ({ children }) => {
	const [template, setTemplate] = useState(
		window.localStorage.getItem('template') || 'four'
	)
	const [files, setFiles] = useState(
		window.localStorage.getItem('images')
			? JSON.parse(window.localStorage.getItem('images'))
			: []
	)
	const templateRef = useRef(null)
	const navigate = useNavigate()

	const handleEdit = (imageId) => {
		navigate('/editor/' + imageId)
	}
	const handleDelete = (imageId) => {
		const newFiles = [...files]
		const index = newFiles.findIndex((file) => file.id === imageId)
		if (index > -1) {
			newFiles.splice(index, 1)
		}
		setFiles(newFiles)
	}

	const handleDownload = async (el, imageFileName = 'meme') => {
		const image = await htmlToImage(el)
		downloadLink(image, imageFileName)
	}

	const handleSaveChanges = (imageId, file) => {
		const newFiles = [...files]
		const index = newFiles.findIndex((file) => file.id === imageId)
		if (index > -1) {
			newFiles[index] = {
				...newFiles[index],
				file
			}
		}
		setFiles(newFiles)
		window.localStorage.setItem('images', JSON.stringify(newFiles))
		navigate('/meme-generator')
	}

	return (
		<AppContext.Provider
			value={{
				templateRef,
				template,
				setTemplate,
				files,
				setFiles,
				handleEdit,
				handleDelete,
				handleDownload,
				handleSaveChanges
			}}
		>
			{children}
		</AppContext.Provider>
	)
}

export function useAppContext() {
	const context = useContext(AppContext)
	if (!context) {
		throw new Error('You need to wrap with AppContextProvider.')
	}
	return context
}

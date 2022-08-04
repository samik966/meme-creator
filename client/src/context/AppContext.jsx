import { createContext, useEffect, useRef, useState, useContext } from 'react'
import {
	deleteFile,
	downloadLink,
	getFiles,
	htmlToImage,
	layouts,
	updateFiles,
	urlArrToFile
} from '@/utils'
import { useNavigate } from 'react-router-dom'
import { useMediaQuery } from 'react-responsive'
import { axios } from '@/utils/axios.helper'
import { deleteDB } from '@/utils/database.helper'

const AppContext = createContext()
export const AppContextProvider = ({ children }) => {
	const isMobile = useMediaQuery({ maxWidth: 767 })
	const isDesktop = useMediaQuery({ minWidth: 768 })
	const [template, setTemplate] = useState(
		window.localStorage.getItem('template') || 'four'
	)
	const allowedLength = layouts[template].size

	const [files, setFiles] = useState([])
	const [downloadLoader, setDownloadLoader] = useState(false)
	const templateRef = useRef(null)
	const navigate = useNavigate()

	useEffect(() => {
		getFiles(setFiles).then((files) => {
			setFiles(files)
		})
	}, [])

	const handleEdit = (imageId) => {
		navigate('/editor/' + imageId)
	}
	const handleDelete = (imageId) => {
		const newFiles = [...files]
		const index = newFiles.findIndex((file) => file.id === imageId)
		if (index > -1) {
			newFiles.splice(index, 1)
		}
		deleteFile(imageId)
		setFiles(newFiles)
	}

	const handleDownload = async (el, imageFileName = 'meme') => {
		setDownloadLoader(true)
		const image = await htmlToImage(el)
		const [imgFile] = await urlArrToFile([image], imageFileName + '.png')
		try {
			await axios.post(
				'/add',
				{
					image: imgFile
				},
				{
					headers: {
						'Content-Type': 'multipart/form-data'
					}
				}
			)
		} catch (err) {
			console.log('Failed to upload image:', err.message)
		}
			downloadLink(image, imageFileName)
			deleteDB()
			setFiles([])
			setDownloadLoader(false)
			navigate('/')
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
		updateFiles(newFiles)
		navigate('/meme-creator')
	}

	return (
		<AppContext.Provider
			value={{
				isMobile,
				isDesktop,
				templateRef,
				template,
				setTemplate,
				files,
				setFiles,
				allowedLength,
				handleEdit,
				handleDelete,
				handleDownload,
				handleSaveChanges,
				downloadLoader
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

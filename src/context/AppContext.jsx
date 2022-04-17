import { createContext, useState, useContext } from 'react'
import html2canvas from 'html2canvas'

const AppContext = createContext()
export const AppContextProvider = ({ children }) => {
	const [template, setTemplate] = useState('four')
	const [files, setFiles] = useState([])

	const handleDownload = async (el, imageFileName = 'meme') => {
		const canvas = await html2canvas(el)
		const image = canvas.toDataURL('image/png', 1.0)
		downloadImage(image, imageFileName)
	}
	const downloadImage = (blob, fileName) => {
		const fakeLink = window.document.createElement('a')
		fakeLink.style = 'display:none;'
		fakeLink.download = fileName
		fakeLink.href = blob
		document.body.appendChild(fakeLink)
		fakeLink.click()
		document.body.removeChild(fakeLink)
		fakeLink.remove()
	}
	return (
		<AppContext.Provider
			value={{
				template,
				setTemplate,
				files,
				setFiles,
				handleDownload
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

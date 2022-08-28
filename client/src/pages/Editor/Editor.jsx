import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAppContext, useEditorContext, SidebarContextProvider } from '@/context'
import { Preview, Sidebar, toolsAreaMapper } from '@/components'
import { tools } from '@/utils'
import './Editor.scss'

const Editor = () => {
	const { id } = useParams()
	const { files } = useAppContext()
	const { tool, setPreview } = useEditorContext()
	const navigate = useNavigate()

	useEffect(() => {
		const previewFile = files.find((file) => file.id === id)?.file
		if (!previewFile) {
			navigate('/meme-creator', { replace: true })
		} else {
			setPreview(previewFile)
		}
	}, [id])  // eslint-disable-line

	const component = tools[tool]?.component
	const ToolPreiewArea = toolsAreaMapper[component]
	return (
		<div className='editor-container'>
			<div className='editPageContainer'>
				<div className='imgContainer'>
					{tool ? <ToolPreiewArea /> : <Preview />}
				</div>
			</div>
			<SidebarContextProvider>
			<Sidebar />
			</SidebarContextProvider>
		</div>
	)
}

export default Editor

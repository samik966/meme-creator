import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Preview, Sidebar, ToolsMapper } from '@/components'
import { useAppContext, useEditorContext } from '@/context'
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
	}, [id])

	const component = tools[tool]?.component
	const ToolComponent = ToolsMapper[component]
	return (
		<div className='editor-container'>
			<div className='editPageContainer'>
				<div className='imgContainer'>
					{tool ? <ToolComponent /> : <Preview />}
				</div>
			</div>
			<Sidebar />
		</div>
	)
}

export default Editor

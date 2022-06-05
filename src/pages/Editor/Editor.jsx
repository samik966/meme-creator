import { Suspense, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Loading, Preview, Sidebar, tools } from '@/components'
import { useAppContext, useEditorContext } from '@/context'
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

	const ToolComponent = tools[tool]?.component

	return (
		<div className='editor-container'>
			<Suspense fallback={<Loading />}>
				<div className='editPageContainer'>
					<div className='imgContainer'>
						{tool ? <ToolComponent /> : <Preview />}
					</div>
				</div>
			</Suspense>
			<Sidebar />
		</div>
	)
}

export default Editor

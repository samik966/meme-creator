import { Suspense, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Preview, Sidebar, tools } from '@/components'
import { useAppContext, useEditorContext } from '@/context'
import './Editor.scss'

const Editor = () => {
	const { id } = useParams()
	const { files } = useAppContext()
	const { tool, setPreview } = useEditorContext()

	useEffect(() => {
		const previewFile = files.find((file) => file.id === id)?.file
		setPreview(previewFile)
	}, [id])

	const ToolComponent = tools[tool]?.component

	return (
		<div className='editor-container'>
			<Suspense fallback={<div>Loading...</div>}>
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

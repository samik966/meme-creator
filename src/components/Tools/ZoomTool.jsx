import { useEditorContext } from '@/context'
import Preview from '../Preview/Preview'

const ZoomTool = () => {
	const { zoomValue } = useEditorContext()
	return <Preview style={{ transform: `scale(${zoomValue})` }} />
}

export default ZoomTool

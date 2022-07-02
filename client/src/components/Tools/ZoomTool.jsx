import { useEditorContext } from '@/context'
import { Preview } from '@/components'

const ZoomTool = () => {
	const { zoomValue } = useEditorContext()
	return <Preview style={{ transform: `scale(${zoomValue})` }} />
}

export default ZoomTool

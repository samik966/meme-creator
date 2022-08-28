import { useEditorContext } from '@/context'
import { Preview } from '@/components'

const ZoomArea = () => {
	const { zoomValue } = useEditorContext()
	return <Preview style={{ transform: `scale(${zoomValue})` }} />
}

export default ZoomArea

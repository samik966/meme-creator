import { useEditorContext } from '@/context'
import { Preview } from '@/components'

const RotateTool = () => {
	const { rotateValue, childTool } = useEditorContext()
	const rotateType = childTool === 'rotationHorizontal' ? 'rotateY' : 'rotate'
	return <Preview style={{ transform: `${rotateType}(${rotateValue}deg)` }} />
}

export default RotateTool

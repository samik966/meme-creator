import { useEditorContext } from '@/context'
import { Preview } from '@/components'

const RotateArea = () => {
	const { rotateValue, childTool } = useEditorContext()
	const rotateType = childTool === 'rotationHorizontal' ? 'rotateY' : 'rotate'
	return <Preview style={{ transform: `${rotateType}(${rotateValue}deg)` }} />
}

export default RotateArea

import { useEditorContext } from '@/context'
import TextToolWidget from '../TextToolWidget/TextToolWidget'
import { tools } from '@/utils'
import ToolButton from './ToolButton'

const EditSidebarSm = () => {
	const { tool, setTool, childTool, handleChildTool, inputField } =
		useEditorContext()
	const childTools = tools[tool]?.children
	const textChildTools = tool === 'text' && tools[tool]?.children
	const inputFieldExist = inputField.length > 0

	const renderChildTools = () => {
		const childrens = tool !== 'text' && childTools
		return (childrens || []).map((child) => {
			const { id, value } = child
			return (
				<ToolButton
					key={id}
					tool={child}
					activeTool={childTool}
					handleClick={() => handleChildTool(id, value)}
				/>
			)
		})
	}
	const renderTools = () => {
		return Object.keys(tools || []).map((t) => {
			const { id } = tools[t]
			return (
				<ToolButton
					key={id}
					tool={tools[t]}
					activeTool={tool}
					handleClick={() => setTool(id)}
				/>
			)
		})
	}

	const renderTextToolChild = () => {
		if (!textChildTools || !inputFieldExist) return null
		return <TextToolWidget {...{ childTools, childTool, handleChildTool }} />
	}
	return (
		<div className='tools'>
			<div className='child tools__container'>
				{childTools && !textChildTools && renderChildTools()}
				{renderTextToolChild()}
			</div>
			<div className='tools__container'>{renderTools()}</div>
		</div>
	)
}

export default EditSidebarSm

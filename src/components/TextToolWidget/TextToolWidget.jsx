import * as Icons from 'react-icons/all'
import { useEditorContext } from '@/context'
import TextWidgetMapper from './TextWidgetMapper'
import './TextToolWidget.scss'
import ToolButton from '../Sidebar/ToolButton'

const TextToolWidget = ({ childTools, childTool, handleChildTool }) => {
	const { inputField, handleTextToolChange, focusInput } = useEditorContext()
	const activeField = inputField.find((field) => field.id === focusInput)

	const renderComponent = () => {
		return (childTools || []).map((tool) => {
			const { id, component } = tool
			const Component = TextWidgetMapper[component]
			const isActive = id === childTool
			return (
				<div key={id} className={`widget`}>
					<ToolButton
						tool={tool}
						activeTool={childTool}
						handleClick={() => handleChildTool(id)}
						className='text-tool-widget__button'
					/>
					{isActive && (
						<Component
							id={id}
							childrens={tool.childrens}
							activeField={activeField}
							handleTextToolChange={handleTextToolChange}
						/>
					)}
				</div>
			)
		})
	}
	return renderComponent()
}

export default TextToolWidget

import { useEditorContext } from '@/context'
import TextToolWidget from '../TextToolWidget/TextToolWidget'
import { tools } from '../Tools'
import * as Icon from 'react-icons/all'

const EditSidebarSm = () => {
	const { tool, setTool, childTool, handleChildTool, inputField } =
		useEditorContext()
	const childTools = tools[tool]?.children
	const textChildTools = tool === 'text' && tools[tool]?.children
	const inputFieldExist = inputField.length > 0

	const renderChildTools = () => {
		const childrens = tool !== 'text' && childTools
		return (childrens || []).map((child) => {
			const { id, icon, title, value } = child
			const IconComponent = Icon[icon]
			const isActive = childTool === id
			return (
				<button
					key={id}
					onClick={() => handleChildTool(id, value)}
					className={`tools__container__item ${isActive ? 'active' : ''}`}
				>
					<p
						title={title}
						className='tools__container__item__icon'
						type='button'
					>
						{icon && <IconComponent />}
					</p>
					<small>{title}</small>
				</button>
			)
		})
	}
	const renderTools = () => {
		return Object.keys(tools || []).map((t) => {
			const id = tools[t].id
			const isActive = id === tool
			const icon = tools[t].icon
			const title = tools[t].title
			const IconComponent = Icon[icon]

			return (
				<button
					key={id}
					onClick={() => setTool(id)}
					className={`tools__container__item ${isActive ? 'active' : ''}`}
				>
					<p
						title={title}
						className='tools__container__item__icon'
						type='button'
					>
						{icon && <IconComponent />}
					</p>
					<small>{title}</small>
				</button>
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

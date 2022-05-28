import { useEditorContext } from '@/context'
import { tools } from '../Tools'
import Button from '../Button/Button'

const EditSidebarLg = () => {
	const { tool, setTool, childTool, handleChildTool } = useEditorContext()
	const childTools = tools[tool]?.children

	const renderChildTools = () => {
		return (childTools || []).map((child) => {
			const { id, icon, title, value } = child
			const Icon = icon
			const isActive = childTool === id
			return (
				<button
					key={id}
					onClick={() => handleChildTool(id, value)}
					className={`tool-item ${isActive ? 'active' : ''}`}
				>
					<p title={title} className='tool-icon' type='button'>
						<Icon />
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
			const Icon = tools[t].icon
			const title = tools[t].title
			return (
				<button
					key={id}
					onClick={() => setTool(id)}
					className={`tool-item ${isActive ? 'active' : ''}`}
				>
					<p title={title} className='tool-icon' type='button'>
						<Icon />
					</p>
					<small>{title}</small>
				</button>
			)
		})
	}
	return (
		<div className='tool-container'>
			<div className='tools'>{renderTools()}</div>
			{childTools && (
				<div className='child tools'>
					<h4 className='tools-heading'>{tools[tool].title} Options</h4>
					{renderChildTools()}
				</div>
			)}
		</div>
	)
}

export default EditSidebarLg

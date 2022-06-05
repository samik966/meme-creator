import { useEditorContext } from '@/context'
import { Suspense, lazy } from 'react'
import { Loading } from '..'
import './TextToolWidget.scss'

const TextToolWidget = ({ childTools, childTool, handleChildTool }) => {
	const { inputField, handleTextToolChange } = useEditorContext()
	const activeField = inputField.find((field) => field.focus)

	const renderComponent = () => {
		return (childTools || []).map((tool) => {
			const { id, title, component } = tool
			const Component = lazy(() =>
				import(/* @vite-ignore */ `./${component}.jsx`)
			)
			const isActive = id === childTool
			return (
				<div
					key={id}
					className={`${id}__widget`}
					onClick={() => handleChildTool(id)}
				>
					<div className={`${id}__widget__heading ${isActive ? 'active' : ''}`}>
						{title}
					</div>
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
	return (
		<Suspense fallback={<Loading />}>
			<div className='text-tool__widgets'>{renderComponent()}</div>
		</Suspense>
	)
}

export default TextToolWidget

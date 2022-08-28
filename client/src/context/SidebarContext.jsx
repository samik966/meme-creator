import { createContext, useContext } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { TextToolWidget, ToolButton } from '@/components'
import { useAppContext, useEditorContext } from '@/context'
import { tools } from '@/utils'

const SidebarContext = createContext()
export const SidebarContextProvider = ({ children }) => {
	const {
		handleSaveChanges,
		files,
		templateRef,
		handleDownload,
		allowedLength,
		downloadLoader
	} = useAppContext()

	const {
		tool,
		setTool,
		childTool,
		handleChildTool,
		inputField,
		handleSave,
		preview
	} = useEditorContext()
	const isMaxFileLength = files.length >= allowedLength
	const navigate = useNavigate()
	const { id } = useParams()

	const childTools = tools[tool]?.children
	const textChildTools = tool === 'text' && tools[tool]?.children
	const inputFieldExist = inputField.length > 0
	const activeToolTitle = tools[tool]?.title
	const childToolsExist = childTools && !textChildTools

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

	const renderTextToolChild = () => {
		if (!textChildTools || !inputFieldExist) return null
		return <TextToolWidget {...{ childTools, childTool, handleChildTool }} />
	}

	const handleSaveChangesWithParams = () => {
		handleSaveChanges(id, preview)
	}

	const handleDownloadWithParam = () => {
		handleDownload(templateRef.current)
	}
	const handleBack = () => {
		if (tool) {
			setTool(null)
		} else {
			navigate(-1)
		}
	}
	const value = {
		handleBack,
		handleSave,
		isMaxFileLength,
		tool,
		id,
		renderTools,
		renderChildTools,
		renderTextToolChild,
		activeToolTitle,
		childToolsExist,
		handleSaveChanges: handleSaveChangesWithParams,
		handleDownload: handleDownloadWithParam,
		downloadLoader
	}
	return (
		<SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
	)
}
export function useSidebarContext() {
	const context = useContext(SidebarContext)
	if (!context) {
		throw new Error('You need to wrap with SidebarContextProvider.')
	}
	return context
}

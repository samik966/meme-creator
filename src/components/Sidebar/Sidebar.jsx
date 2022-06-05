import { useEffect } from 'react'
import { useAppContext, useEditorContext } from '@/context'
import { TEMPLATE_CONFIG } from '@/utils'
import { useNavigate, useParams } from 'react-router-dom'
import SidebarLg from './SidebarLg'
import SidebarSm from './SidebarSm'

const Sidebar = () => {
	const {
		isMobile,
		isDesktop,
		template,
		handleSaveChanges,
		files,
		templateRef,
		handleDownload
	} = useAppContext()
	const { tool, setTool, handleSave, preview } = useEditorContext()
	const navigate = useNavigate()
	const { id } = useParams()
	const allowedLength = TEMPLATE_CONFIG[template].size
	const isMaxFileLength = files.length === allowedLength

	const changeTopBarPosition = () => {
		const headerRef = document.querySelector('.header')
		const editorRef = document.querySelector('.editor-container')
		const height = headerRef.offsetHeight
		if (isMobile) {
			const topBar = document.querySelector('.sidebar-sm__topbar')
			topBar.style.top = `${height}px`
			const bottomNavRef = document.querySelector('.sidebar-sm__content')

			editorRef.style.paddingTop = `${topBar.offsetHeight}px`
			editorRef.style.height = `calc(100vh - ${
				bottomNavRef.offsetHeight + height
			}px )`
		} else {
			editorRef.style.paddingTop = 0
			editorRef.style.height = `calc(100vh - ${headerRef.offsetHeight}px )`
		}
	}

	useEffect(() => {
		window.addEventListener('resize', changeTopBarPosition)

		return () => window.removeEventListener('resize', changeTopBarPosition)
	})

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

	const props = {
		handleSaveChanges: handleSaveChangesWithParams,
		handleDownload: handleDownloadWithParam,
		handleBack,
		handleSave,
		isMaxFileLength,
		tool,
		id
	}
	return (
		<>
			{isMobile && <SidebarSm {...props} />}
			{isDesktop && <SidebarLg {...props} />}
		</>
	)
}

export default Sidebar

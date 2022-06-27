import { useAppContext } from '@/context'
import EmptyLayout from './EmptyLayout'
import LayoutTool from './LayoutTool'
import { layouts } from '@/utils'
import './Layout.scss'

const Layout = () => {
	const {
		template,
		files: images,
		templateRef,
		handleDelete,
		handleEdit
	} = useAppContext()
	const { size, className } = layouts[template]
	const difference = size - images.length >= 0 ? size - images.length : 0
	const containerClassName = `layoutContainer ${className}`

	if (images.length === 0) {
		return (
			<div className={containerClassName} ref={templateRef}>
				<EmptyLayout size={difference} />
			</div>
		)
	}

	return (
		<div className={containerClassName} ref={templateRef}>
			{images.slice(0, size).map(({ id, file }, idx) => (
				<div className={`col-${idx}`} key={`image-${idx}`}>
					{file && (
						<>
							<LayoutTool {...{ imagePos: id, handleDelete, handleEdit }} />
							<img src={file} alt={`image-${idx}`} />
						</>
					)}
				</div>
			))}
			<EmptyLayout size={difference} />
		</div>
	)
}

export default Layout

import { useSidebarContext } from '@/context'

const EditSidebarLg = () => {
	const {
		activeToolTitle,
		childToolsExist,
		renderTools,
		renderChildTools,
		renderTextToolChild
	} = useSidebarContext()
	return (
		<div className='tools'>
			<div className='tools__container'>{renderTools()}</div>
			<div className='child tools__container'>
				{childToolsExist && (
					<>
						<h4 className='tools__container__heading'>
							{activeToolTitle} Options
						</h4>
						{renderChildTools()}
					</>
				)}
				{renderTextToolChild()}
			</div>
		</div>
	)
}

export default EditSidebarLg

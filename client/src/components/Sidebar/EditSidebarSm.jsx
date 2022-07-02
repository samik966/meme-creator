import { useSidebarContext } from '@/context'

const EditSidebarSm = () => {
	const {
		childToolsExist,
		renderTools,
		renderChildTools,
		renderTextToolChild
	} = useSidebarContext()
	return (
		<div className='tools'>
			<div className='child tools__container'>
				{childToolsExist && renderChildTools()}
				{renderTextToolChild()}
			</div>
			<div className='tools__container'>{renderTools()}</div>
		</div>
	)
}

export default EditSidebarSm

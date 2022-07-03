import { Icons } from '@/utils'
const LayoutTool = ({imagePos, handleDelete, handleEdit }) => {
	return (
		<div className='layout-tool' data-html2canvas-ignore="true">
			<Icons.FiEdit2 title='Edit Image' onClick={() => handleEdit(imagePos)} />
			<Icons.FiTrash2 title='Delete Image' onClick={() => handleDelete(imagePos)} />
		</div>
	)
}

export default LayoutTool

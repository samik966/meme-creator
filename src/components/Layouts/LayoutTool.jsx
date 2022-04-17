import { FiEdit2, FiTrash2 } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
const LayoutTool = ({imagePos, handleDelete, handleEdit }) => {
	return (
		<div className='layout-tool'>
			<FiEdit2 title='Edit Iamge' onClick={() => handleEdit(imagePos)} />
			<FiTrash2 title='Delete Image' onClick={() => handleDelete(imagePos)} />
		</div>
	)
}

export default LayoutTool

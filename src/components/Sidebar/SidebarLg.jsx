import { useAppContext, useEditorContext } from '@/context'
import { IoIosArrowBack, IoIosSave } from 'react-icons/io'
import { useNavigate, useParams } from 'react-router-dom'
import Button from '../Button/Button'
import EditSidebarLg from './EditSidebarLg'

import UploadSidebarLg from './UploadSidebarLg'
const SidebarLg = () => {
	const { tool, setTool, handleSave, preview } = useEditorContext()
	const { handleSaveChanges } = useAppContext()
	const navigate = useNavigate()
	const { id } = useParams()

	const handleBck = () => {
		if (tool) {
			setTool(null)
		} else {
			navigate(-1)
		}
	}
	return (
		<div className='sidebar-lg'>
			<div className='sidebar-lg__topbar'>
				<Button
					className='text-black'
					icon={<IoIosArrowBack />}
					onClick={handleBck}
				>
					Back
				</Button>
				{tool && id && (
					<Button
						className='btn-primary text-white'
						icon={<IoIosSave style={{ fontSize: '16px' }} />}
						onClick={handleSave}
					>
						Save
					</Button>
				)}
			</div>
			<div className='sidebar-lg__content'>
				{id && <EditSidebarLg />}
				{!id && <UploadSidebarLg />}
				{!tool && id && (
					<Button
						className='btn-primary text-white'
						icon={<IoIosSave style={{ fontSize: '20px' }} />}
						onClick={() => handleSaveChanges(id, preview)}
					>
						Save Changes
					</Button>
				)}
			</div>
		</div>
	)
}

export default SidebarLg

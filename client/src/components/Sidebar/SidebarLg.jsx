import { IoIosArrowBack, IoIosSave } from 'react-icons/io'
import { useSidebarContext } from '@/context'
import { Button } from '@/components'
import EditSidebarLg from './EditSidebarLg'
import UploadSidebarLg from './UploadSidebarLg'
import './SidebarLg.scss'

const SidebarLg = () => {
	const { handleBack, handleSave, handleSaveChanges, tool, id } =
		useSidebarContext()
	return (
		<div className='sidebar-lg'>
			<div className='sidebar-lg__topbar'>
				<Button
					className='btn-text'
					icon={<IoIosArrowBack />}
					onClick={handleBack}
				>
					Back
				</Button>
				{tool && id && (
					<Button
						className='btn-primary btn-text-invert'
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
						className='btn-primary btn-text-invert'
						icon={<IoIosSave style={{ fontSize: '20px' }} />}
						onClick={handleSaveChanges}
					>
						Save Changes
					</Button>
				)}
			</div>
		</div>
	)
}

export default SidebarLg

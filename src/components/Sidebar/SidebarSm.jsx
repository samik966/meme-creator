import { useRef } from 'react'
import { IoIosArrowBack, IoIosSave, IoIosArrowDropdown } from 'react-icons/io'
import Button from '../Button/Button'
import EditSidebarSm from './EditSidebarSm'
import UploadSidebarSm from './UploadSidebarSm'
import './SidebarSm.scss'

const SidebarSm = ({
	handleBack,
	handleSave,
	handleDownload,
	handleSaveChanges,
	isMaxFileLength,
	tool,
	id
}) => {
	return (
		<div className='sidebar-sm'>
			<div className='sidebar-sm__topbar'>
				<Button
					className='text-white'
					icon={<IoIosArrowBack />}
					onClick={handleBack}
				>
					Back
				</Button>
				{!id && (
					<Button
						icon={<IoIosArrowDropdown />}
						className='btn-outline'
						onClick={handleDownload}
					>
						Download
					</Button>
				)}
				{!tool && id && (
					<Button
						className='btn-outline'
						icon={<IoIosSave style={{ fontSize: '20px' }} />}
						onClick={handleSaveChanges}
					>
						Save Changes
					</Button>
				)}
				{tool && id && (
					<Button
						className='btn-outline'
						icon={<IoIosSave style={{ fontSize: '16px' }} />}
						onClick={handleSave}
					>
						Save
					</Button>
				)}
			</div>
			<div className='sidebar-sm__content'>
				{id && <EditSidebarSm />}
				{!id && !isMaxFileLength && <UploadSidebarSm />}
			</div>
		</div>
	)
}

export default SidebarSm

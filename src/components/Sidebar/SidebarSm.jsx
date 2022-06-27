import { IoIosArrowBack, IoIosSave, IoIosArrowDropdown } from 'react-icons/io'
import { Button } from '@/components'
import EditSidebarSm from './EditSidebarSm'
import UploadSidebarSm from './UploadSidebarSm'
import './SidebarSm.scss'
import { useSidebarContext } from '@/context'

const SidebarSm = () => {
	const {
		handleBack,
		handleSave,
		handleDownload,
		isMaxFileLength,
		handleSaveChanges,
		tool,
		id
	} = useSidebarContext()

	return (
		<div className='sidebar-sm'>
			<div className='sidebar-sm__topbar'>
				<Button
					className='btn-text'
					icon={<IoIosArrowBack />}
					onClick={handleBack}
				>
					Back
				</Button>
				{!id && (
					<Button
						icon={<IoIosArrowDropdown />}
						className='btn-outline btn-outline-primary'
						onClick={handleDownload}
					>
						Download
					</Button>
				)}
				{!tool && id && (
					<Button
						className='btn-outline btn-outline-primary'
						icon={<IoIosSave style={{ fontSize: '20px' }} />}
						onClick={handleSaveChanges}
					>
						Save Changes
					</Button>
				)}
				{tool && id && (
					<Button
						className='btn-outline btn-outline-primary'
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

import { Icons } from '@/utils'
import { Button, Loader } from '@/components'
import { useAppContext, useSidebarContext } from '@/context'
import EditSidebarSm from './EditSidebarSm'
import UploadSidebarSm from './UploadSidebarSm'
import './SidebarSm.scss'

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
	const { downloadLoader } = useAppContext()
	return (
		<div className='sidebar-sm'>
			{downloadLoader && <Loader />}
			<div className='sidebar-sm__topbar'>
				<Button
					className='btn-text'
					icon={<Icons.IoIosArrowBack />}
					onClick={handleBack}
				>
					Back
				</Button>
				{!id && isMaxFileLength && (
					<Button
						icon={<Icons.IoIosArrowDropdown />}
						className='btn-outline btn-outline-primary'
						onClick={handleDownload}
					>
						Download
					</Button>
				)}
				{!tool && id && (
					<Button
						className='btn-outline btn-outline-primary'
						icon={<Icons.IoIosSave style={{ fontSize: '20px' }} />}
						onClick={handleSaveChanges}
					>
						Save Changes
					</Button>
				)}
				{tool && id && (
					<Button
						className='btn-outline btn-outline-primary'
						icon={<Icons.IoIosSave style={{ fontSize: '16px' }} />}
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

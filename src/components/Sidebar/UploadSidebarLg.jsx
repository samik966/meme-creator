import { useAppContext } from '@/context'
import Button from '../Button/Button'
import Upload from '../Upload/Upload'

const UploadSidebarLg = () => {
	const { templateRef, handleDownload } = useAppContext()
	return (
		<div className='upload-sidebar'>
			<Upload />
			<Button
				className='btn-primary text-white'
				onClick={() => handleDownload(templateRef.current)}
			>
				Download
			</Button>
		</div>
	)
}

export default UploadSidebarLg

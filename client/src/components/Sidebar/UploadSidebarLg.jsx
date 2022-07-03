import { useSidebarContext } from '@/context'
import { Button, Upload } from '@/components'

const UploadSidebarLg = () => {
	const { handleDownload, isMaxFileLength } = useSidebarContext()
	return (
		<div className='upload-sidebar'>
			{!isMaxFileLength && <Upload />}
			{isMaxFileLength && (
				<Button
					className='btn-primary btn-text-invert'
					onClick={handleDownload}
				>
					Download
				</Button>
			)}
		</div>
	)
}

export default UploadSidebarLg

import { useAppContext, useSidebarContext } from '@/context'
import { Button, Upload, Loader } from '@/components'

const UploadSidebarLg = () => {
	const { handleDownload, isMaxFileLength } = useSidebarContext()
	const { downloadLoader } = useAppContext()
	return (
		<div className='upload-sidebar'>
			{downloadLoader && <Loader />}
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

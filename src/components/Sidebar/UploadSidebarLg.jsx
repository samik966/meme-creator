import Button from '../Button/Button'
import Upload from '../Upload/Upload'

const UploadSidebarLg = ({ handleDownload, isMaxFileLength }) => {
	return (
		<div className='upload-sidebar'>
			{!isMaxFileLength && <Upload />}
			<Button className='btn-primary text-white' onClick={handleDownload}>
				Download
			</Button>
		</div>
	)
}

export default UploadSidebarLg

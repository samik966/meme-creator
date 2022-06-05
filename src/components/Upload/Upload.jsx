import { useState } from 'react'
import { useAppContext } from '@/context'
import { TEMPLATE_CONFIG, imageToDataUrl, addFile } from '@/utils'
import { v4 as uuidv4 } from 'uuid'
import './Upload.scss'
import { Loading } from '..'
const Upload = ({ className = '' }) => {
	const { template, files, setFiles } = useAppContext()
	const [loader, setLoader] = useState(false)
	const handleChange = (e) => {
		const allowedLength = TEMPLATE_CONFIG[template].size
		if (e.target.files && files.length < allowedLength) {
			const filesArr = [...e.target.files]
			Promise.all(
				filesArr.map(
					(file) =>
						new Promise((resolve, _reject) => {
							setLoader(true)
							imageToDataUrl(file, (dataUrl) => {
								resolve({
									id: uuidv4(),
									file: dataUrl,
									mime: file.type
								})
							})
						})
				)
			).then((dataUrls) => {
				setLoader(false)
				addFile(dataUrls, files)
				setFiles([...files, ...dataUrls])
			})
		} else {
			alert(`You can upload a maximum of ${allowedLength} files`)
		}
		e.target.value = ''
	}
	return (
		<div className='upload'>
			{loader && <Loading />}
			<input
				onChange={handleChange}
				className='upload__input'
				type='file'
				name='file'
				id='file'
				accept='image/*'
				multiple
			/>
			<label className={`upload__label ${className}`} htmlFor='file'>
				<svg
					xmlns='http://www.w3.org/2000/svg'
					width='24'
					height='24'
					fill='none'
					stroke='currentColor'
					strokeLinecap='round'
					strokeLinejoin='round'
					strokeWidth='2'
					className='feather feather-upload'
					viewBox='0 0 24 24'
				>
					<path d='M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4'></path>
					<path d='M17 8L12 3 7 8'></path>
					<path d='M12 3L12 15'></path>
				</svg>
				<span>&nbsp;Upload Files</span>
			</label>
		</div>
	)
}

export default Upload

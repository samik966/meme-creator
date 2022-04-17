import { useAppContext } from '@/context'
import './Upload.scss'

const allowedFileLength = {
	one: 1,
	two: 2,
	three: 3,
	four: 4
}

const Upload = ({ files, setFiles }) => {
	const { template } = useAppContext()
	const handleChange = (e) => {
		if (e.target.files && e.target.files.length > 0) {
			const images = [...e.target.files].map((file) => {
				const image = URL.createObjectURL(file)
				return image
			})
			if (files.length + images.length <= allowedFileLength[template]) {
				setFiles([...files, ...images])
			}
			e.target.value = ''
		}
	}
	return (
		<div className='upload'>
			<input
				onChange={handleChange}
				className='upload__input'
				type='file'
				name='file'
				id='file'
				accept='image/*'
				multiple
			/>
			<label className='upload__label' htmlFor='file'>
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

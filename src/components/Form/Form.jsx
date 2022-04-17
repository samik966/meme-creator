import { Suspense, useRef } from 'react'
import { templates, Button } from '@/components'
import { useAppContext } from '@/context'
import './Form.scss'

const Form = ({ files, handleDelete, handleEdit }) => {
	const { template, handleDownload } = useAppContext()
	const templateRef = useRef(null)
	const handleSubmit = (e) => {
		e.preventDefault()
		console.log(e)
		const formData = new FormData()
		formData.append('file', files)
	}

	const Template = templates[template].component
	return (
		<Suspense fallback={<div>Loading...</div>}>
			<form
				className='form'
				method='post'
				encType='multipart-formdata'
				onSubmit={handleSubmit}
			>
				<Template
					{...{ images: files, templateRef, handleDelete, handleEdit }}
				/>
				<Button
					className='btn-primary'
					onClick={() => handleDownload(templateRef.current)}
				>
					Download
				</Button>
			</form>
		</Suspense>
	)
}

export default Form

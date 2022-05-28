import { Suspense, useRef } from 'react'
import { templates, Button } from '@/components'
import { useAppContext } from '@/context'
import './Form.scss'

const Form = () => {
	const {
		files,
		template,
		templateRef,
		handleDelete,
		handleEdit,
		handleDownload
	} = useAppContext()
	const handleSubmit = (e) => {
		e.preventDefault()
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
			</form>
		</Suspense>
	)
}

export default Form

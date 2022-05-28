import { useEditorContext } from '@/context'
import React from 'react'
import './Preview.scss'

const Preview = ({ style }) => {
	const { editRef, preview } = useEditorContext()
	return (
		<div ref={editRef} className='preview__container'>
			<img style={style} src={preview} alt='preview-image' />
		</div>
	)
}

export default Preview

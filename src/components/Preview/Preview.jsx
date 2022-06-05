import { useEditorContext } from '@/context'
import { useEffect } from 'react'
import FloatText from '../FloatText/FloatText'
import './Preview.scss'

const Preview = ({ style, children, ...restProps }) => {
	const { previewRef, preview } = useEditorContext()
	return (
		<div
			ref={previewRef}
			className='preview__container'
			style={{
				backgroundImage: `url(${preview})`,
				backgroundSize: 'contain',
				backgroundPosition: 'center',
				backgroundRepeat: 'no-repeat',
				...style
			}}
			{...restProps}
		>
			{children}
		</div>
	)
}

export default Preview

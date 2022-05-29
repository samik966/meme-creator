import { useEditorContext } from '@/context'
import { useEffect } from 'react'
import FloatText from '../FloatText/FloatText'
import './Preview.scss'

const Preview = ({ style, children, ...restProps }) => {
	const { editRef, preview } = useEditorContext()
	return (
		<div
			ref={editRef}
			className='preview__container'
			style={{
				backgroundImage: `url(${preview})`,
				backgroundSize: 'contain',
				backgroundPosition: 'center',
				backgroundRepeat: 'no-repeat'
			}}
			{...restProps}
		>
			{children}
		</div>
	)
}

export default Preview

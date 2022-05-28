import { useRef, useState, useEffect } from 'react'
import 'cropperjs/dist/cropper.min.css'
import Cropper from 'react-cropper'
import { useEditorContext } from '@/context'

const style = {
	container: {
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center'
	}
}
const CropTool = () => {
	const { cropRef, cropRatio: aspectRatio, setTool, setChildTool, preview, setPreview } = useEditorContext()
	useEffect(() => {
		if (cropRef.current) {
			cropRef.current.cropper.setAspectRatio(aspectRatio)
		}
	}, [aspectRatio])

	return (
		<div style={style.container}>
			<Cropper
				ref={cropRef}
				style={{ height: '100%', width: '100%' }}
				zoomTo={0.5}
				dragMode='move'
				initialAspectRatio={1}
				src={preview}
				viewMode={1}
				minCropBoxHeight={10}
				minCropBoxWidth={10}
				background={true}
				responsive={true}
				checkOrientation={false}
			/>
		</div>
	)
}

export default CropTool

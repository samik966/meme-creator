import { lazy } from 'react'
import {
	MdCropFree,
	MdCropPortrait,
	MdCrop32,
	MdCrop169,
	MdOutlineCrop,
	MdRotateLeft,
	MdTextFields,
	MdZoomOutMap
} from 'react-icons/md'
import { AiOutlineRotateLeft, AiOutlineRotateRight, AiOutlineZoomIn, AiOutlineZoomOut } from 'react-icons/ai'
import { CgEditFlipH, CgEditFlipV } from 'react-icons/cg'
export const tools = {
	crop: {
		id: 'crop',
		icon: MdOutlineCrop,
		title: 'Crop Image',
		component: lazy(() => import('./CropTool')),
		children: [
			{
				id: 'freeCrop',
				icon: MdCropFree,
				title: 'Free Crop',
				value: null,
			},
			{
				id: 'rotationRight',
				icon: MdCropPortrait,
				title: '3 : 4',
				value: 3/4,
			},
			{
				id: 'rotationVertical',
				icon: MdCrop32,
				title: '3 : 2',
				value: 3/2,
			},
			{
				id: 'rotationHorizontal',
				icon: MdCrop169,
				title: '16 : 9',
				value: 16/9,
			}
		]
	},
	rotation: {
		id: 'rotation',
		icon: MdRotateLeft,
		title: 'Rotate Image',
		component: lazy(() => import('./RotateTool')),
		children: [
			{
				id: 'rotationLeft',
				icon: AiOutlineRotateLeft,
				title: 'Left',
				value: -90
			},
			{
				id: 'rotationRight',
				icon: AiOutlineRotateRight,
				title: 'Right',
				value: 90
			},
			{
				id: 'rotationVertical',
				icon: CgEditFlipV,
				title: 'Flip Vertical',
				value: 180
			},
			{
				id: 'rotationHorizontal',
				icon: CgEditFlipH,
				title: 'Flip Horizontal',
				value: 180
			}
		]
	},
	zoom: {
		id: 'zoom',
		icon: MdZoomOutMap,
		title: 'Zoom In/Out',
		component: lazy(() => import('./ZoomTool')),
		children: [
			{
				id: 'zoomIn',
				icon: AiOutlineZoomIn,
				title: 'Zoom In',
				value: 0.1
			},
			{
				id: 'zoomOut',
				icon: AiOutlineZoomOut,
				title: 'Zoom Out',
				value: -0.1
			}
		]
	},
	text: {
		id: 'text',
		icon: MdTextFields,
		title: 'Add Text',
		component: lazy(() => import('./TextTool'))
	}
}

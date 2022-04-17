import React from 'react'
import LayoutTool from './LayoutTool'

const FourCol = ({ images, templateRef, handleDelete, handleEdit }) => {
	return (
		<div className='layoutContainer fourCol' ref={templateRef}>
			{[...Array(4).keys()].map((idx) => (
				<div className={`col-${idx}`} key={`image-${idx}`}>
					{images[idx] && (
						<>
							<LayoutTool {...{imagePos: idx, handleDelete, handleEdit }} />
							<img src={images[idx]} alt={`image-${idx}`} />
						</>
					)}
				</div>
			))}
		</div>
	)
}

export default FourCol

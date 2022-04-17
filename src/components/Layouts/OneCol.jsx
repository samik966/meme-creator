import LayoutTool from './LayoutTool'

const OneCol = ({ images, templateRef, handleDelete, handleEdit }) => {
	return (
		<div className='layoutContainer oneCol' ref={templateRef}>
			{[...Array(1).keys()].map((idx) => (
				<div className={`col-${idx}`} key={`image-${idx}`}>
					{images[idx] && (
						<>
							<LayoutTool {...{ imagePos: idx, handleDelete, handleEdit }} />
							<img src={images[idx]} alt={`image-${idx}`} />
						</>
					)}
				</div>
			))}
		</div>
	)
}

export default OneCol

import LayoutTool from './LayoutTool'

const TwoCol = ({ images, templateRef, handleDelete, handleEdit }) => {
	return (
		<div className='layoutContainer twoCol' ref={templateRef}>
			{[...Array(2).keys()].map((idx) => (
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

export default TwoCol

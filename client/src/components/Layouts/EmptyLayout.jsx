const EmptyLayout = ({ size }) => {
	return [...Array(size).keys()].map((idx) => (
		<div className={`col-${idx}`} key={`image-${idx}`} />
	))
}

export default EmptyLayout

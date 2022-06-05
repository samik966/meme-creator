import './Select.scss'

const Select = ({ values, onChange, currentValue }) => {
	const renderOptions = () => {
		return values.map((option, index) => {
			const { style, value } = option
			return (
				<option key={index} value={value} style={style}>
					{value}
				</option>
			)
		})
	}
	return (
		<div className='select__container'>
			<select className='select' value={currentValue} onChange={onChange}>
				{renderOptions()}
			</select>
			<span className='select__focus'></span>
		</div>
	)
}

export default Select

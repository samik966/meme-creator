import * as Icons from 'react-icons/all'
import './Toggle.scss'

const DefaultOn = () => <div>On</div>
const DefaultOff = () => <div>Off</div>

const Toggle = ({ on, off, onClick, active }) => {
	const OnIcon = Icons[on] ?? DefaultOn
	const OffIcon = Icons[off] ?? DefaultOff
	const Icon = active ? OnIcon : OffIcon
	const className = active ? 'toggle-on' : 'toggle-off'
	return (
		<div className='toggle' onClick={onClick}>
			<div className={`toggle__toggler ${className}`}>
				<Icon />
			</div>
		</div>
	)
}

export default Toggle

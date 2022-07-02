import { useNavigate } from 'react-router-dom'
import * as Icons from 'react-icons/all'
import { Button, Footer, Title } from '@/components'
import { useAppContext } from '@/context'
import { layouts } from '@/utils'
import './LayoutTemplates.scss'

const LayoutTemplates = () => {
	const { template, setTemplate } = useAppContext()
	const navigate = useNavigate()
	const handleClick = (temp) => {
		window.localStorage.setItem('template', temp)
		setTemplate(temp)
	}

	const renderTemplates = () => {
		return Object.keys(layouts || []).map((temp) => {
			const isActive = temp === template
			const { icon } = layouts[temp]
			const Icon = Icons[icon]
			return (
				<div key={temp} className={`img-container ${isActive ? 'active' : ''}`}>
					{isActive && <Icons.RiCheckLine className='active-icon' />}
					<Icon onClick={() => handleClick(temp)} />
				</div>
			)
		})
	}
	return (
		<>
			<Title>Choose Template</Title>
			<div className='template-container'>
				<div className='template-items'>{renderTemplates()}</div>
				<Footer>
					<Button
						className='btn-secondary anim-float btn-text-invert'
						style={{ letterSpacing: '0.2rem' }}
						onClick={() => navigate('/meme-creator')}
						icon={<Icons.RiArrowRightSLine style={{ fontSize: '18px' }} />}
						iconPos='right'
					>
						Proceed
					</Button>
				</Footer>
			</div>
		</>
	)
}

export default LayoutTemplates

import { Button, Footer, templates, Title } from '@/components'
import { useAppContext } from '@/context'
import { RiCheckLine, RiArrowRightSLine } from 'react-icons/ri'
import './Templates.scss'
import { useNavigate } from 'react-router-dom'

const Templates = () => {
	const { template, setTemplate } = useAppContext()
	const navigate = useNavigate()
	const handleClick = (temp) => {
		window.localStorage.setItem('template', temp)
		setTemplate(temp)
	}

	const renderTemplates = () => {
		return Object.keys(templates || []).map((temp) => {
			const isActive = temp === template
			const { icon } = templates[temp]
			const Icon = icon
			return (
				<div key={temp} className={`img-container ${isActive ? 'active' : ''}`}>
					{isActive && <RiCheckLine className='active-icon' />}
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
						className='btn-primary anim-float text-white'
						style={{ letterSpacing: '0.2rem' }}
						onClick={() => navigate('/meme-generator')}
						icon={<RiArrowRightSLine style={{ fontSize: '18px' }} />}
						iconPos='right'
					>
						Proceed
					</Button>
				</Footer>
			</div>
		</>
	)
}

export default Templates

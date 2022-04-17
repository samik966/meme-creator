import { Upload } from '@/components'
import { IoIosArrowBack } from 'react-icons/io'
import { useNavigate } from 'react-router-dom'
const SidebarLg = () => {
	const navigate = useNavigate()
	return (
		<div className='sidebar-lg'>
			<div className='sidebar-lg__topbar'>
				<button
					className='sidebar-lg__topbar__back'
					onClick={() => navigate(-1)}
				>
					<IoIosArrowBack /> Back
				</button>
			</div>
			<Upload />
		</div>
	)
}

export default SidebarLg

import { Upload } from '@/components'
import { IoIosArrowBack } from 'react-icons/io'
const SidebarLg = ({ files, setFiles }) => {
	return (
		<div className='sidebar-lg'>
			<div className='sidebar-lg__topbar'>
				<IoIosArrowBack />	Back
			</div>
			<Upload {...{ files, setFiles }} />
		</div>
	)
}

export default SidebarLg

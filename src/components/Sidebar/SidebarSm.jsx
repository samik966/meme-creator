import { Upload } from '@/components'

const SidebarSm = ({ files, setFiles }) => {
	return (
		<div className='sidebar-sm'>
			<Upload {...{ files, setFiles }} />
		</div>
	)
}

export default SidebarSm

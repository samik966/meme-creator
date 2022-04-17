import SidebarLg from './SidebarLg'
import SidebarSm from './SidebarSm'
import './Sidebar.scss'
const Sidebar = ({ files, setFiles }) => {
	return (
		<>
			<SidebarSm {...{ files, setFiles }} />
			<SidebarLg {...{ files, setFiles }} />
		</>
	)
}

export default Sidebar

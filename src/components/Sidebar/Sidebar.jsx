import { useAppContext } from '@/context'
import SidebarLg from './SidebarLg'
import SidebarSm from './SidebarSm'

const Sidebar = () => {
	const { isMobile, isDesktop } = useAppContext()
	return (
		<>
			{isMobile && <SidebarSm />}
			{isDesktop && <SidebarLg />}
		</>
	)
}

export default Sidebar

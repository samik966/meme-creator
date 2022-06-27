import { Layout, Sidebar } from '@/components'
import { SidebarContextProvider } from '@/context'
import './MemeCreator.scss'
const MemeCreator = () => (
	<div className='meme-creator'>
		<Layout />
		<SidebarContextProvider>
			<Sidebar />
		</SidebarContextProvider>
	</div>
)

export default MemeCreator

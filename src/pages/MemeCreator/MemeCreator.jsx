import { Layout, Sidebar } from '@/components'
import { SidebarContextProvider, useAppContext } from '@/context'
import { useEffect } from 'react'
import './MemeCreator.scss'
const MemeCreator = () => {
	const { files, allowedLength } = useAppContext()
	useEffect(() => {
		if (allowedLength === files.length) {
			// urlArrToFile(files, 'meme.png', 'image/png').then(console.log)
		}
	}, [files])
	return (
		<div className='meme-creator'>
			<Layout />
			<SidebarContextProvider>
				<Sidebar />
			</SidebarContextProvider>
		</div>
	)
}

export default MemeCreator

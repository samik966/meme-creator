import { BiHomeAlt, BiUpload, BiPlusCircle } from 'react-icons/bi'
export const navTabs = {
  navTabs: [
    {
      id: 'gallery',
      icon: BiHomeAlt,
      title: 'View Gallery',
      component: 'Gallery'
    },
    {
      id: 'template',
      icon: BiPlusCircle,
      title: 'Choose Template',
      component: 'TemplatesPage'
    },
    {
      id: 'memeGenerator',
      icon: BiUpload,
      title: 'Create Meme',
      component: 'MemeGenerator'
    }
  ]
}

import React from 'react'
import { Heading, layouts } from '../components'
import { useAppContext } from '../context/AppContext'
import { RiCheckLine } from 'react-icons/ri'
import './Templates.scss'

const Templates = () => {
  const { template, setTemplate } = useAppContext()
  const handleClick = (layout) => {
    setTemplate(layout)
  }

  const renderLayouts = () => {
    return Object.keys(layouts || []).map(layout => {
      const isActive = layout === template
      const { icon } = layouts[layout]
      const Icon = icon
      return (
        <div key={layout} className={`img-container ${isActive ? 'active' : ''}`}>
          {isActive && <RiCheckLine className='active-icon' />}
          <Icon onClick={() => handleClick(layout)} />
        </div>
      )
    }
    )
  }
  return (
    <div className="template-container">
      <Heading>Choose Template</Heading>
      <div className="template-items">
        {renderLayouts()}
      </div>
    </div>
  )
}

export default Templates
import { useState } from 'react'
import { tools } from '.'
import { useAppContext } from '../../context/AppContext'

const Tools = ({ handleChange }) => {
  const { tool, setTool } = useAppContext()

  const childTools = tools[tool]?.children

  const renderChildTools = () => {
    return (childTools || []).map(child => {
      const { id, icon, title, value } = child
      const Icon = icon
      return (
        <div key={id} className={`tool-item`} >
          <button title={title} className='tool-button' type='button' onClick={() => handleChange(id, value)}>
            <Icon />
            <small>{title}</small>
          </button>
        </div>
      )
    })
  }
  const renderTools = () => {
    return Object.keys(tools || []).map(t => {
      const isActive = t === tool
      const Icon = tools[t].icon
      const title = tools[t].title
      const id = tools[t].id
      return (
        <div key={id} className={`tool-item ${isActive ? 'active' : ''}`} >
          <button title={title} className='tool-button' type='button' onClick={() => setTool(t)}>
            <Icon />
          </button>
        </div>

      )
    })
  }
  return (
    <div className="tool-container">
      {childTools && (
        <div className="tools child">
          {renderChildTools()}
        </div>
      )}
      <div className="tools">
        {renderTools()}
      </div>
    </div>
  )
}

export default Tools
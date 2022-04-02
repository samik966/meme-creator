import React from 'react'

const Tab = ({children, isActive, ...restProps}) => {
  const activeClassName = isActive ? 'active' : ''
  return (
    <div className={`nav-tabs-icon ${activeClassName}`} {...restProps}>{children}</div>
  )
}

export default Tab
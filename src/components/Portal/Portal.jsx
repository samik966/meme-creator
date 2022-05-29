import React from 'react'
import ReactDOM from 'react-dom'

function addCss(element, style) {
	for (const property in style) element.style[property] = style[property]
}

export default function Portal({ children, parent, className, style }) {
	const el = React.useMemo(() => document.createElement('div'), [])
	React.useEffect(() => {
		const target = parent && parent.appendChild ? parent : document.body
		const classList = ['portal-container']
		if (className) className.split(' ').forEach((item) => classList.push(item))
		classList.forEach((item) => el.classList.add(item))
		addCss(el, style)
		target.appendChild(el)
		return () => {
			target.removeChild(el)
		}
	}, [el, parent, className])
	return ReactDOM.createPortal(children, el)
}

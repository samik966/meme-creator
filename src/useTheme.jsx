import { useEffect, useState } from 'react'
import { themes } from './themes'
import { colorsNumeric } from './utils/colors'

const set = (property, value) => {
	document.documentElement.style.setProperty(`--${property}`, value)
}

const cssProperties = (themeObj) => {
	for (const [property, value] of Object.entries(themeObj)) {
		set(property, colorsNumeric(value))
	}
}

export const useTheme = () => {
	const themeKey = window.localStorage.getItem('theme') || 'light'
	const [theme, setTheme] = useState(themeKey)

  useEffect(() => {
    const themeObj = themes[theme]
		cssProperties(themeObj)
  },[theme])

	const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
		setTheme(newTheme)
		const themeObj = themes[newTheme]
		window.localStorage.setItem('theme', newTheme)
		cssProperties(themeObj)
	}
	return { theme, toggleTheme }
}

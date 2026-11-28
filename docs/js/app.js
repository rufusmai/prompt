import { Popover, Tooltip } from 'bootstrap'
import lightTheme from '../../scss/prompt.scss?inline'
import darkTheme from '../../scss/prompt_dark.scss?inline'

const themes = { light: lightTheme, dark: darkTheme }

const preferredTheme = () => {
    const stored = localStorage.getItem('theme')
    if (stored === 'light' || stored === 'dark') {
        return stored
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const style = document.createElement('style')
document.head.appendChild(style)

let theme = preferredTheme()
const applyTheme = () => {
    style.textContent = themes[theme]
    localStorage.setItem('theme', theme)
}
applyTheme()

document.addEventListener('toggletheme', () => {
    theme = theme === 'light' ? 'dark' : 'light'
    applyTheme()
})

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => new Tooltip(el))
    document.querySelectorAll('[data-bs-toggle="popover"]').forEach(el => new Popover(el))
})

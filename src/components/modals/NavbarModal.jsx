
import { useEffect, useRef, useState } from 'react'
import { NavbarSmall } from '@/components/modals/NavbarSmall'
import menuIcon from '@/assets/icons/menu.svg'
import closeIcon from '@/assets/icons/close.svg'
import './styles/NavbarModal.css'

export function NavbarModal() {
    const [isOpen, setIsOpen] = useState(false)
    const menuButtonRef = useRef(null)
    const menuPanelRef = useRef(null)

    useEffect(() => {
        if (!isOpen) {
            return
        }

        document.documentElement.classList.add('menu-open')
        return () => document.documentElement.classList.remove('menu-open')
    }, [isOpen])

    useEffect(() => {
        const closeOnOutsideClick = (event) => {
            const clickedButton = menuButtonRef.current?.contains(event.target)
            const clickedPanel = menuPanelRef.current?.contains(event.target)

            if (!clickedButton && !clickedPanel) {
                setIsOpen(false)
            }
        }

        document.addEventListener('pointerdown', closeOnOutsideClick)
        return () => document.removeEventListener('pointerdown', closeOnOutsideClick)
    }, [])

    return (
        <div className="menu-wrapper">
            <button
                ref={menuButtonRef}
                className="menu-cont"
                type="button"
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
                aria-controls="primary-navigation"
                onClick={() => setIsOpen((open) => !open)}
            >
                <img src={isOpen ? closeIcon : menuIcon} alt="" />
                <span className="menu-label">{isOpen ? 'Close' : 'Menu'}</span>
            </button>
            <NavbarSmall isNavHidden={!isOpen} navRef={menuPanelRef} />
        </div>
    )
}
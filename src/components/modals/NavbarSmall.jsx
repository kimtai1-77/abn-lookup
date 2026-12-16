
import { useState } from 'react'
import { NavLinkMenu } from '@/components/modals/NavLinkMenu'
import arrowDown from '@/assets/icons/keyboard_arrow_down.svg'
import './styles/NavbarSmall.css'

const menus = [
    { name: 'search', label: 'Search' },
    { name: 'tools', label: 'Tools & Resources' },
    { name: 'help', label: 'Help' },
]

export function NavbarSmall({ isNavHidden, navRef }) {
    const [activeMenu, setActiveMenu] = useState(null)

    return <>
        <nav
            ref={navRef}
            id="primary-navigation"
            className={`links-cont ${isNavHidden ? 'hidden' : ''}`}
            aria-label="Primary navigation"
        >
            <a className="nav-link nav-home" href="#top">Home</a>
            {menus.map(({ name, label }) => {
                const isActive = activeMenu === name

                return (
                    <div className={`nav-item nav-${name}`} key={name}>
                        <button
                            className="nav-link"
                            type="button"
                            aria-expanded={isActive}
                            aria-controls={`${name}-menu`}
                            onClick={() => setActiveMenu(isActive ? null : name)}
                        >
                            <span>{label}</span>
                            <img className="nav-arrow" src={arrowDown} alt="" />
                        </button>
                        <NavLinkMenu menu={name} showMenu={isActive} />
                    </div>
                )
            })}
        </nav>
    </>
}
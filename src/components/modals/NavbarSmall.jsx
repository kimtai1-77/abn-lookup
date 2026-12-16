
import { useState } from 'react'
import { NavLinkMenu } from '@/components/modals/NavLinkMenu'
import './styles/NavbarSmall.css'

export function NavbarSmall({isNavHidden}) {

const [activeMenu, setActiveMenu] = useState(null);

    return <>
        <div className={`links-cont ${isNavHidden ? "hidden" : ""}`}>
            <div className="nav-link">
                <div className='nav-link-name'>
                    Home
                </div>
            </div>

            <div className="nav-link nav-search" 
                onMouseEnter={() => setActiveMenu("search")}
                onMouseLeave={() => setActiveMenu(null)}
                >
                <div className='nav-link-name'>
                    Search
                </div>
                <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 -960 960 960" 
                    >
                    <path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/>
                </svg>
                <NavLinkMenu menu="search" showMenu = {activeMenu === "search"} />
            </div>

            <div className="nav-link nav-tools"
                onMouseEnter={() => setActiveMenu("tools")}
                onMouseLeave={() => setActiveMenu(null)}
                >
                <div className='nav-link-name'>
                    Tools & Resources
                </div>
                <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 -960 960 960" 
                    >
                    <path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/>
                </svg>
                <NavLinkMenu menu="tools" showMenu = {activeMenu === "tools"} />
            </div>

            <div className="nav-link nav-help"
                onMouseEnter={() => setActiveMenu("help")}
                onMouseLeave={() => setActiveMenu(null)}
            >
                <div className='nav-link-name'>
                    Help
                </div>
                <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 -960 960 960" 
                    >
                    <path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/>
                </svg>
                <NavLinkMenu menu='help' showMenu = {activeMenu === 'help'} />
            </div>
        </div>
    </>
}
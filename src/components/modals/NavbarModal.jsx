
import { useState } from 'react'
import { NavbarSmall } from '@/components/modals/NavbarSmall'
import './styles/NavbarModal.css'

export function NavbarModal() {

const [isHidden, setIsHidden] = useState(true);

    return <>
        <div className={`menu-cont ${isHidden ? "" : "open"}`}
            onClick={() => setIsHidden((prev) => !prev)}
            >
            <svg className={`menu-icon ${isHidden ? "" : "hidden"}`} 
                xmlns="http://www.w3.org/2000/svg"  
                viewBox="0 -960 960 960" 
                >
                <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z"/>
            </svg>
            <svg className={`menu-close ${isHidden ? "hidden" : ""}`}
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 -960 960 960"
                >
                <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/>
            </svg>
            <div className={`menu-label ${isHidden ? "" : "hidden"}`}>
                Menu
            </div>
        </div>
        <NavbarSmall isNavHidden = {isHidden}/>
    </>
}
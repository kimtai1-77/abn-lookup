
import logoMini from '@/assets/logos/logo-abr-mini.svg'
import './styles/Navbar.css'

export function Navbar() {
    return <>
        <div className="navbar-cont">
            <div className="navbar-img">
                <img src={logoMini} alt="ABR Logo" />
            </div>
            <div className="nav-links-cont">
                <div className="nav-link">
                    Home
                    <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 -960 960 960"  
                        >
                        <path d="M240-200h120v-240h240v240h120v-360L480-740 240-560v360Zm-80 80v-480l320-240 320 240v480H520v-240h-80v240H160Zm320-350Z"/>
                    </svg>
                </div>
                <div className="nav-link">
                    Search
                    <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 -960 960 960" 
                        >
                        <path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/>
                    </svg>
                </div>
                <div className="nav-link">
                    Tools & Resources
                    <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 -960 960 960" 
                        >
                        <path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/>
                    </svg>
                </div>
                <div className="nav-link">
                    Help
                    <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        viewBox="0 -960 960 960" 
                        >
                        <path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/>
                    </svg>
                </div>
            </div>
        </div>
    </>
}

import './styles/NavLinkMenu.css'

export function NavLinkMenu({showMenu, menu}) {
    return <>
        <div className={`nav-menu-cont ${showMenu && menu === "search" ? "" : "hidden"}`}>
            <div className="nav-menu-item">
                Advanced query
            </div>
            <div className="nav-menu-item">
                Statistical query
            </div>
        </div>

        <div className={`nav-menu-cont ${showMenu && menu === "tools" ? "" : "hidden"}`}>
            <div className="nav-menu-item">
                Web services
            </div>
            <div className="nav-menu-item">
                ABN Lookup tools
            </div>
            <div className="nav-menu-item">
                Deductible gift recipients
            </div>
            <div className="nav-menu-item">
                ATO app
            </div>
            <div className="nav-menu-item">
                Quick links
            </div>
            <div className="nav-menu-item">
                Bulk extract
            </div>
            <div className="nav-menu-item">
                ABN refresh
            </div>
        </div>

        <div className={`nav-menu-cont ${showMenu && menu === "help" ? "" : "hidden"}`}>
            <div className="nav-menu-item">
                Update your ABN details
            </div>
            <div className="nav-menu-item">
                Frequently asked questions
            </div>
            <div className="nav-menu-item">
                Glossary
            </div>
            <div className="nav-menu-item">
                Deductible gift recipients
            </div>
            <div className="nav-menu-item">
                Charitable tax concessions
            </div>
            <div className="nav-menu-item">
                Search tips
            </div>
            <div className="nav-menu-item">
                Entity types
            </div>
            <div className="nav-menu-item">
                Government agencies
            </div>
        </div>
    </>
    }
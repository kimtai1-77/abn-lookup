
import './styles/NavLinkMenu.css'

const menuItems = {
    search: ['Advanced query', 'Statistical query'],
    tools: [
        'Web services',
        'ABN Lookup tools',
        'Deductible gift recipients',
        'ATO app',
        'Quick links',
        'Bulk extract',
        'ABN refresh',
    ],
    help: [
        'Update your ABN details',
        'Frequently asked questions',
        'Glossary',
        'Deductible gift recipients',
        'Charitable tax concessions',
        'Search tips',
        'Entity types',
        'Government agencies',
    ],
}

export function NavLinkMenu({ showMenu, menu }) {
    return (
        <div id={`${menu}-menu`} className={`nav-menu-cont ${showMenu ? '' : 'hidden'}`}>
            {menuItems[menu].map((item) => (
                <div className="nav-menu-item" key={item}>{item}</div>
            ))}
        </div>
    )
}
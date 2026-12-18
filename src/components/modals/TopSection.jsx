
import abnLookupLogo from '@/assets/logos/abn-lookup-logo-eb-garamond.png'
import abrLogo from '@/assets/logos/logo-abr-nt-400.png'
import './styles/TopSection.css'

export function TopSection() {
    return (
    <>
        <div className="top-section-wrapper">
            <div className="top-section-cont">
                <img id='abn-logo' src={abnLookupLogo} alt="ABN Lookup Logo" />
                <img className='abr-logo' src={abrLogo} alt="ABR Logo" />
            </div>
        </div>
    </>
)
}
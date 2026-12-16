import './styles/Footer.css'

export function Footer() {
    return (
        <footer className="footer">
            <div className="footer-inner">
                <nav className="footer-links" aria-label="Footer">
                    <a href="https://abr.business.gov.au/Home/About">About us</a>
                    <a href="https://abr.business.gov.au/Home/PrivacyPolicies">Privacy Policies</a>
                    <a href="https://abr.business.gov.au/ContactUs">Contact Us</a>
                    <a href="https://abr.business.gov.au/Home/Disclaimer">Disclaimer</a>
                    <a href="https://abr.business.gov.au/Home/OtherLanguages">Other languages</a>
                    <a href="https://abr.business.gov.au/Home/SiteMap">Site map</a>
                </nav>
                <span className="footer-copyright">
                    &copy; 2026 Australian Business Register
                </span>
            </div>
        </footer>
    )
}
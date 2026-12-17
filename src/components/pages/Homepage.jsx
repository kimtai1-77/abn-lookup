
import { useState } from 'react'
import { SearchBar } from '@/components/modals/SearchBar'
import { TopSection } from '@/components/modals/TopSection'
import { linkNotBuilt } from '@/utils/alertPopups'
import './styles/Homepage.css'

export function Homepage() {

const [input, setInput] = useState("");

    return <>
        
        <div className="main-cont">
            <div className="main-top">
                <TopSection />
            </div>
            <div className="main-left">
                <p>
                    ABN Lookup gives you free access to public Australian Business Number (ABN) information from the Australian Business Register.
                </p>
                <p className="list-intro">
                    You can use it to:
                </p>
                <ul className="content-list">
                    <li>
                        <svg className='svg-light'
                            xmlns="http://www.w3.org/2000/svg" 
                            viewBox="0 0 24 24" 
                            >
                            <path d="M12,19L5,12l7-7l7,7l-7,7Z"/>
                        </svg>
                        Check if an ABN is active or cancelled
                    </li>
                    <li>
                        <svg className='svg-light'
                            xmlns="http://www.w3.org/2000/svg" 
                            viewBox="0 0 24 24" 
                            >
                            <path d="M12,19L5,12l7-7l7,7l-7,7Z"/>
                        </svg>
                        See the business type and GST status
                    </li>
                    <li>
                        <svg className='svg-light'
                            xmlns="http://www.w3.org/2000/svg" 
                            viewBox="0 0 24 24" 
                            >
                            <path d="M12,19L5,12l7-7l7,7l-7,7Z"/>
                        </svg>
                        View public details provided to the ABR
                    </li>
                    <li>
                        <svg className='svg-light'
                            xmlns="http://www.w3.org/2000/svg" 
                            viewBox="0 0 24 24" 
                            >
                            <path d="M12,19L5,12l7-7l7,7l-7,7Z"/>
                        </svg>
                        See historical trading names (where available).
                    </li>
                </ul>
                <p>
                    No login is needed
                </p>
            </div>
            <div className="main-right">
                <SearchBar 
                    setInput = {setInput}
                    input = {input}
                />
                <p>Doing multiple searches? Use <span className='link' onClick={() => {linkNotBuilt()}} >ABN Lookup tools</span> to help you.</p>
                
                <div className="block">
                    <div className="block-header">
                        <div className="block-header-img-cont">
                            <svg 
                                xmlns="http://www.w3.org/2000/svg" 
                                viewBox="0 0 24 24"
                                >
                                <path d="M21.3,18.7l-3-3l1.4-1.4l3,3l-1.4,1.4Zm-3.6-12L16.3,5.3l3-3l1.4,1.4l-3,3ZM6.3,6.7l-3-3L4.7,2.3l3,3L6.3,6.7Zm-3.6,12L1.3,17.3l3-3l1.4,1.4l-3,3ZM5.83,21l1.63-7.03L2,9.25L9.2,8.63L12,2l2.8,6.63L22,9.25l-5.45,4.72L18.18,21L12,17.27L5.83,21Z"/>
                            </svg>
                        </div>
                        <h2>Who ABN Lookup is hvvhjvhjvhvhjvhjvvj for</h2>
                    </div>
                    <div className='block-text'>
                        <p className="list-intro">ABN Lookup can be used by:</p>
                        <ul className="content-list">
                            <li>
                                <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    viewBox="0 0 24 24" 
                                    >
                                    <path d="M12,19L5,12l7-7l7,7l-7,7Z"/>
                                </svg>
                                The public - to check a business before buying
                            </li>
                            <li>
                                <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    viewBox="0 0 24 24" 
                                    >
                                    <path d="M12,19L5,12l7-7l7,7l-7,7Z"/>
                                </svg>
                                Businesses - to check suppliers, partners or their own details
                            </li>
                            <li>
                                <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    viewBox="0 0 24 24" 
                                    >
                                    <path d="M12,19L5,12l7-7l7,7l-7,7Z"/>
                                </svg>
                                Accountants, tax agents and advisers - to verify business information
                            </li>
                            <li>
                                <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    viewBox="0 0 24 24" 
                                    >
                                    <path d="M12,19L5,12l7-7l7,7l-7,7Z"/>
                                </svg>
                                Government agencies - to confirm business identity
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="block">
                    <div className="block-header">
                        <div className="block-header-img-cont">
                            <svg 
                                xmlns="http://www.w3.org/2000/svg" 
                                viewBox="0 0 24 24" 
                                >
                                <path d="M21.3,18.7l-3-3l1.4-1.4l3,3l-1.4,1.4Zm-3.6-12L16.3,5.3l3-3l1.4,1.4l-3,3ZM6.3,6.7l-3-3L4.7,2.3l3,3L6.3,6.7Zm-3.6,12L1.3,17.3l3-3l1.4,1.4l-3,3ZM5.83,21l1.63-7.03L2,9.25L9.2,8.63L12,2l2.8,6.63L22,9.25l-5.45,4.72L18.18,21L12,17.27L5.83,21Z"/>
                            </svg>
                        </div>
                        <h2>Manage an ABN</h2>
                    </div>
                    <div className='block-text'>
                        <p>To apply for, update or cancel an ABN, go the <span className="link">Australian Business Register (ABR)</span>.</p>
                    </div>
                </div>

                <div className="block">
                    <div className="block-header">
                        <div className="block-header-img-cont">
                            <svg 
                                xmlns="http://www.w3.org/2000/svg" 
                                viewBox="0 0 24 24">
                                <path d="M21.3,18.7l-3-3l1.4-1.4l3,3l-1.4,1.4Zm-3.6-12L16.3,5.3l3-3l1.4,1.4l-3,3ZM6.3,6.7l-3-3L4.7,2.3l3,3L6.3,6.7Zm-3.6,12L1.3,17.3l3-3l1.4,1.4l-3,3ZM5.83,21l1.63-7.03L2,9.25L9.2,8.63L12,2l2.8,6.63L22,9.25l-5.45,4.72L18.18,21L12,17.27L5.83,21Z"/>
                            </svg>
                        </div>
                        <h2>Keep your ABN details up to date</h2>
                    </div>
                    <div className='block-text'>
                        <p>Accurate ABN details help government agencies confirm your identity and check if you are eligible for grants and emergency support.</p>
                        <p>You must update your ABN within 28 days if your details change or your business stops operating.</p>
                        <p>Your ABN may be cancelled if records show you are no longer carrying on a business.</p>
                    </div>
                </div>
                    
                <div className="block">
                    <div className="block-header">
                        <div className="block-header-img-cont">
                            <svg 
                                xmlns="http://www.w3.org/2000/svg" 
                                viewBox="0 0 24 24" 
                                >
                                <path d="M21.3,18.7l-3-3l1.4-1.4l3,3l-1.4,1.4Zm-3.6-12L16.3,5.3l3-3l1.4,1.4l-3,3ZM6.3,6.7l-3-3L4.7,2.3l3,3L6.3,6.7Zm-3.6,12L1.3,17.3l3-3l1.4,1.4l-3,3ZM5.83,21l1.63-7.03L2,9.25L9.2,8.63L12,2l2.8,6.63L22,9.25l-5.45,4.72L18.18,21L12,17.27L5.83,21Z"/>
                            </svg>
                        </div>
                        <h2>ABN data for your systems</h2>
                    </div>
                    <div className='block-text'>
                        <p>Use our free web services to validate ABNs, pre-fill forms and keep your information accurate and up to date. Learn more about our <span className="link" onClick={() => {linkNotBuilt()}} >ABN Lookup web services</span>.</p>
                    </div>
                </div>
            </div>
        </div>
    </>
}

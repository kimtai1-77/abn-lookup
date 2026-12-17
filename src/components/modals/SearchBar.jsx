
import { featureNotBuilt } from '@/utils/alertPopups'
import './styles/Searchbar.css'

export function SearchBar({input, setInput}) {
    return (
        <div className="search-cont">
            <h1>Search for a business by ABN, ACN or name:</h1>
            <div className="search">
                <input 
                    type="text" 
                    placeholder=""
                    value = {input}
                    onChange = {(e) => setInput(e.target.value)}
                />
                <button
                    onClick={() => {featureNotBuilt()}}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 -960 960 960"
                        >
                        <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z"/>
                    </svg>
                </button>
            </div>
        </div>
    )
}
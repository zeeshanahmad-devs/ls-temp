import React, { useState } from 'react'
import Cookies from "js-cookie";
import { Link } from "react-router-dom";

const SearchFilter = () => {

    const [name, setName] = useState(null);
    const [type, setType] = useState(null);
    const [dob, setDob] = useState(null);
    const [dod, setDod] = useState(null);
    const [countryRestPlace, setCountryRestPlace] = useState(null);
    const [restplace, setRestPlace] = useState(null);
    const token = Cookies.get("Token");
    
    const handleSearch = () => {
        const searchParams = `?name=${name}&type=${type}&dob=${dob}&dod=${dod}&countryRestPlace=${countryRestPlace}&restplace=${restplace}`;
        return `/list${searchParams}`;
    };
    return (
        <div className='customContainer'>
            <div className="row g-3 justify-content-center mb-5" style={{ background: '#5bb4d6', borderRadius: '10px' }}>
                <div className="col-2 mb-3 mb-lg-4 position-relative">
                    <label htmlFor="name" className="form-label">
                        Name:
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Name"
                        className="form-control inputSearchField"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="off"
                        required
                    />
                </div>
                <div className="col-2 mb-3 mb-lg-4 position-relative">
                    <label htmlFor="type" className="form-label">
                        Type:
                    </label>
                    <select
                        name="type"
                        id="type"
                        className="form-control findLocatoin inputSearchField"
                        // onChange={(e) => {
                        //   // setRelation_id(e.target.options[e.target.selectedIndex].id)
                        // }}
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                    >
                        <option>Select Type</option>
                        <option value="human" id="person">Person</option>
                        <option value="pets" id="pet">Pet</option>
                    </select>
                </div>
                <div className="col-2 mb-3 mb-lg-4 position-relative">
                    <label htmlFor="lsdob" className="form-label">
                        Date of Birth:
                    </label>
                    <input
                        id="lsdob"
                        type="date"
                        className="form-control w-100 paragraphStandard inputSearchField"
                        name="dob"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                    />
                </div>
                <div className="col-2 mb-3 mb-lg-4 position-relative">
                    <label htmlFor="lsdd" className="form-label">
                        Date of Death:
                    </label>
                    <input
                        id="lsdd"
                        type="date"
                        className="form-control w-100 paragraphStandard inputSearchField"
                        name="dod"
                        value={dod}
                        onChange={(e) => setDod(e.target.value)}
                    />
                </div>
                <div className="col-2 mb-3 mb-lg-4 position-relative">
                    <label htmlFor="name" className="form-label">
                        Country of Restplace:
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Name"
                        className="form-control inputSearchField"
                        value={countryRestPlace}
                        onChange={(e) => setCountryRestPlace(e.target.value)}
                        autoComplete="off"
                        required
                    />
                </div>
                <div className="col-2 mb-3 mb-lg-4 position-relative">
                    <label htmlFor="name" className="form-label">
                        Location of Restplace
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Name"
                        className="form-control inputSearchField"
                        value={restplace}
                        onChange={(e) => setRestPlace(e.target.value)}
                        autoComplete="off"
                        required
                    />
                </div>
                <div className="col-2 mb-3 mb-lg-4" style={{ display: 'flex', alignItems: 'end' }}>
                    <Link to={handleSearch()} className="btnBase btnPrimary w-100" style={{ background: '#5cb491', textAlign: 'center' }}>
                        Search
                    </Link>


                </div>
            </div>
        </div>
    )
}

export default SearchFilter
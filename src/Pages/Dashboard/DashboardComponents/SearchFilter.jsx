import React, { useState, useEffect } from 'react'
import Cookies from "js-cookie";
import { Link } from "react-router-dom";
import { CircularProgress } from "@mui/material";
import { PlusCircleFill, XCircleFill } from "react-bootstrap-icons";
import { populateLocations, populateOptions } from '../../../api';

const SearchFilter = () => {

    const [name, setName] = useState(null);
    const [type, setType] = useState(null);
    const [dob, setDob] = useState(null);
    const [dod, setDod] = useState(null);
    const [countryRestPlace, setCountryRestPlace] = useState(null);
    const [restplace, setRestPlace] = useState(null);

    const [country_loc_id, setCountry_loc_id] = useState(1521);
    const [myCountry, setMyCountry] = useState(null);
    const [locations, setLocations] = useState(null);
    const [isLocationLoading, setIsLocationLoading] = useState(false);
    const [resting_place_loc_id, setResting_place_loc_id] = useState(null);
    const [subLocations, setSubLocation] = useState(null);
    const [countries, setCountries] = useState(null);
    const [getCountryErr, setGetCountryErr] = useState(null);

    const token = Cookies.get("Token");

    const handleSearch = () => {
        const searchParams = `?name=${name}&type=${type}&dob=${dob}&dod=${dod}&countryRestPlace=${countryRestPlace}&restplace=${restplace}`;
        return `/list${searchParams}`;
    };

    const handleCountryChange = (e) => {
        if (e.target.options[e.target.selectedIndex].id) {
            setCountry_loc_id(Number(e.target.options[e.target.selectedIndex].id));
            setMyCountry(e.target.value);
            setCountryRestPlace(e.target.value)
            populateLocations(e.target.options[e.target.selectedIndex].id, setIsLocationLoading, setLocations, token);
        } else {
            setLocations([]);
        }
    };
    const handleCancelClick = () => {
        populateLocations(country_loc_id, setIsLocationLoading, setLocations, token);
    }

    useEffect(() => {
        populateOptions(setIsLocationLoading, setCountries, setGetCountryErr, token)
    }, []);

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
                        Country Restplace
                    </label>
                    <select
                        name="country"
                        id="restplaceCountry"
                        className="form-control w-100 paragraphStandard inputSearchField"
                        onChange={(e) => {
                            handleCountryChange(e);
                        }}
                    >
                        <option>Country of Restplace:</option>
                        {countries != null ? (
                            countries?.map((country, i) => (
                                <option
                                    key={i}
                                    id={country?.location_id}
                                    value={country?.location_title}
                                >
                                    {country?.location_title}
                                </option>
                            ))
                        ) : (
                            <>
                                <option id="" value="">
                                    No Data Found
                                </option>
                                {/* <option id="1522" value="usa">
                                USA
                                </option> */}
                            </>
                        )}
                    </select>
                </div>
                {isLocationLoading ? <div style={{ textAlign: 'center' }}><CircularProgress size={20} /></div> :
                    <div className='col-2 mb-3 mb-lg-4 position-relative'>
                        <label htmlFor="name" className="form-label">
                        Location of Restplace
                    </label>
                        <select
                            name="location"
                            id="restplaceLocation"
                            className="form-control w-100 paragraphStandard inputSearchField"
                            onChange={(e) => {
                                const selectedOption = e.target.options[e.target.selectedIndex];
                                const id = selectedOption.id;
                                populateLocations(id, setIsLocationLoading, setLocations, token)
                                setResting_place_loc_id(
                                    e.target.options[e.target.selectedIndex].id
                                );
                                setSubLocation(e.target.value);
                            }}
                        >
                            {locations !== null && locations.length > 0 ? (
                                locations.map((location, i) => (
                                    <option
                                        key={i}
                                        id={location.location_id}
                                        value={location.location_title}
                                    >
                                        {location.location_title}

                                    </option>
                                ))
                            ) : (
                                <>
                                    <option id="4" value="Garden Town">
                                        No Data Found
                                    </option>
                                </>
                            )}
                        </select>
                        {(locations !== null && locations.length > 0) && <XCircleFill style={{ position: 'absolute', right: '15px', top: '67%', transform: 'translateY(-50%)' }} onClick={handleCancelClick} />}
                    </div>}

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
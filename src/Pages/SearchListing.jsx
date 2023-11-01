import React, { useEffect, useState } from 'react'
import Footer from '../Layouts/Footer/Footer'
import NavBar from '../Layouts/Header/NavBar'
import heroImage from "../Assets/img/image4.png";
import { Link, useLocation } from 'react-router-dom';
import Cookies from 'js-cookie';
import { fetchHumans, search } from '../api';
import { Checkbox, CircularProgress } from '@mui/material';
import LifeStonesCard from './Dashboard/DashboardComponents/LifeStonesCard';
import headerBg from "../Assets/img/sunsetAndTree.jpg";
import { Image } from 'react-bootstrap';
function SearchListing() {

    const [humanData, setHumanData] = useState(null);
    const [isLoading, setIsloading] = useState(false);
    const [searchData, setSearchData] = useState([]);

    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);

    const name = searchParams.get('name');
    const type = searchParams.get('type');
    const dob = searchParams.get('dob');
    const dod = searchParams.get('dod');
    const token = Cookies.get("Token");

    const payload = {
        "type": type
    }
    useEffect(() => {
        fetchHumans(setHumanData, setIsloading, token);
        search(setSearchData, payload, type, token);
    }, [])

    return (
        <div>
            <div className="">
                <NavBar selectedNav="home" />
            </div>
            <div
                //   className="heroSectionWrapper"
                style={{ backgroundImage: `url(${heroImage})`, height: '30vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            >
                <div className="customContainer ">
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
                                value={''}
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
                                onChange={(e) => {
                                    // setRelation_id(e.target.options[e.target.selectedIndex].id)
                                }}
                                value={type}
                            >
                                <option value="person" id="person">Person</option>
                                <option value="pet" id="pet">Pet</option>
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
                            />
                        </div>
                        <div className="col-2 mb-3 mb-lg-4" style={{ display: 'flex', alignItems: 'end' }}>
                            <Link to={'/list'} className="btnBase btnPrimary w-100" style={{ background: '#5cb491', textAlign: 'center' }}>
                                Search
                            </Link>

                        </div>
                    </div>
                </div>
            </div>
            <div className='customContainer'>

                {searchData && searchData.length > 0 && <div style={{ padding: '20px  0px ' }}>
                    <p style={{ fontWeight: 'bold', margin: '0px', fontSize: '1.75rem' }}>Filter Results</p>
                    <p>{searchData.length} Life stones Found</p>
                </div>}
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div style={{ border: '1px solid #5cb491', width: '20%', height: '20%', padding: '20px 0px', borderRadius: '10px' }}>
                        <div className="col-12 text-start mb-3">
                            <Checkbox defaultChecked color="success" />
                            <label
                                labelfor="rememberMe"
                                className="form-check-label "
                            >
                                Human
                            </label>
                        </div>
                        <div className="col-12 text-start mb-3">
                            <Checkbox color="success" />
                            <label
                                labelfor="rememberMe"
                                className="form-check-label "
                            >
                                Pets
                            </label>
                        </div>
                    </div>
                    <div style={{ width: '75%' }}>
                        {
                            searchData && searchData != null && searchData.length > 0 ?
                                isLoading ? <CircularProgress /> : searchData.map((human, index) => {
                                    return (
                                        <Link to={`/detail/${type}/${type === 'human'? human?.human_id : human?.pet_id }`} className='text-decoration-none normalText dLsLinks' style={{ display: 'flex', justifyContent: 'center' }}>
                                            <div className='lifeStoneCardWrapper' style={{ height: 'auto', border: '1px solid #e7e4e4' }}>
                                                <div className="lsCardBody" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', margin: '0px' }}>
                                                    <div style={{ display: 'flex', gap: '5%', alignItems: 'flex-start' }}>
                                                        {human && human?.images && index !== undefined && human.images[index] && human.images[index][60] && (
                                                            <img src={human?.images[index][60]?.image_url} alt="image" style={{ height: '80px', width: '80px', borderRadius: '10px' }} />
                                                        )}

                                                        <div>
                                                            <h3 style={{ margin: '0px' }}>{human?.name}</h3>
                                                            <p style={{ margin: '0px' }}>{human?.bio}</p>
                                                            <p style={{ margin: '0px' }}>{human?.name_of_cemetery}</p>
                                                            {/* <p style={{margin:'0px'}}>{human?.obituary_cause}</p> */}
                                                            {/* headerBg */}
                                                        </div>
                                                    </div>
                                                    {/* <div style={{ display: 'flex', gap: '5px', alignItems: 'baseline' }}>
                                                    <h3>Bio:</h3>
                                                    <p>{human?.bio}</p>
                                                </div> */}
                                                    {/* <div style={{display:'flex',gap:'5px',alignItems:'baseline'}}>
                                                    <h3>Gender:</h3>
                                                    <p>{human?.gender}</p>
                                                </div> */}
                                                    {/* <div style={{ display: 'flex', gap: '5px', alignItems: 'baseline' }}>
                                                    <h3>Name of cemetry:</h3>
                                                    <p>{human?.name_of_cemetery}</p>
                                                </div>
                                                <div style={{ display: 'flex', gap: '5px', alignItems: 'baseline' }}>
                                                    <h3>Obituary cause:</h3>
                                                    <p>{human?.obituary_cause}</p>
                                                </div> */}
                                                    {/* <div style={{display:'flex',gap:'5px',alignItems:'baseline'}}>
                                                    <h3>Prefered_charities:</h3>
                                                    <p>{human?.prefered_charities}</p>
                                                </div> */}
                                                    {/* <h3>Name: {human?.name}</h3>
                                                <p>Bio: {human?.bio}</p>
                                                <p>Gender: {human?.gender}</p>
                                                <p>Name of cemetry: {human?.name_of_cemetery}</p>
                                                <p>Obituary cause: {human?.obituary_cause}</p>
                                                <p>Prefered_charities: {human?.prefered_charities}</p> */}
                                                </div>
                                            </div>

                                        </Link>
                                    )
                                }) :
                                <h2 className="secondaryHeading fw-bold" style={{ textAlign: 'center' }}>
                                    <span className="primaryText">No Data Found</span>
                                </h2>
                        }</div>
                </div>
            </div>
            {/* <div className="subscribeWrapper">
                <div className="customContainer overflow-hidden">
                    <div className="row g-2 justify-content-center align-items-center ">
                        <div className="col-12 col-lg-3 col-xl-2 text-center text-lg-start">
                            <h2 className="secondaryHeading fw-bold">Subscribe</h2>
                        </div>
                        <div className="col-12 col-lg-6 col-xl-8">
                            <input
                                type="email"
                                placeholder="Enter email here"
                                className="subEmail"
                            />
                        </div>
                        <div className="col-12 col-lg-3 col-xl-2 text-center text-lg-end mt-4 pt-2 pt-lg-0 mt-lg-0">
                            <button className="subSignUpBtn">Sign Up</button>
                        </div>
                    </div>
                </div>
            </div> */}
            <Footer />
        </div>
    )
}

export default SearchListing
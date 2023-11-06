import React, { useEffect, useState } from 'react';
import { XCircleFill } from 'react-bootstrap-icons';
import { populateLocations, fetchRelationships, updateFamilyMember } from '../../../api';
import axios from "../../../Assets/Utils/api";
import Cookies from 'js-cookie';
import { CircularProgress } from '@mui/material';
import { toast } from 'react-toastify';

const UpdateFamilyModal = props => {

    const GET_COUNTRIES = "api/location/countries/";

    const token = Cookies.get("Token");
    const [name, setName] = useState(props?.updatedData?.name);
    const [bio, setBio] = useState(props?.updatedData?.bio);
    const [gender, setGender] = useState(props?.updatedData?.gender);
    const [dob, setDob] = useState(props?.updatedData?.dob)
    const [dod, setDod] = useState(props?.updatedData?.dod);
    const [country_loc_id, setCountry_loc_id] = useState(1521);
    const [isLocationLoading, setIsLocationLoading] = useState(false);
    const [resting_place_loc_id, setResting_place_loc_id] = useState(null);
    const [subLocation, setSubLocation] = useState(null);
    const [myCountry, setMyCountry] = useState(null);
    const [locations, setLocations] = useState([])
    const [countries, setCountries] = useState(null);
    const [getCountryErr, setGetCountryErr] = useState(null);
    const [getRelationships, setRelationships] = useState(null);
    const [loading, setLoading] = useState(false);
    const [relation_id, setRelation_id] = useState(props?.updatedData?.relationship_id);
    const [familyMemberId, setFamilyMemberId] = useState(props?.updatedData?.family_id)


    const handleChangeField = (setState) => (e) => setState(e.target.value);



    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !country_loc_id || !dob || !dod || !gender || !bio || !relation_id || !familyMemberId) {
            toast.error("All fields are required", {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                newestOnTop: false,
                closeOnClick: true,
                rtl: false,
                pauseOnFocusLoss: true,
                draggable: true,
                pauseOnHover: true,
                theme: "light"
            });
            return;
        }
        const body = {
            "name": name,
            "country_loc_id": country_loc_id,
            "dob": dob,
            "dod": dod,
            "gender": gender,
            "bio": bio,
            "relation_id": relation_id,
            "id": familyMemberId
        }
        updateFamilyMember(body, token);
    };
    const handleCountryChange = (e) => {
        if (e.target.options[e.target.selectedIndex].id) {
            setCountry_loc_id(Number(e.target.options[e.target.selectedIndex].id));
            setMyCountry(e.target.value);
            populateLocations(e.target.options[e.target.selectedIndex].id, setIsLocationLoading, setLocations, token);
        } else {
            setLocations([]);
        }
    };
    const handleCancelClick = () => {
        populateLocations(country_loc_id, setIsLocationLoading, setLocations, token);
    }
    const populateOptions = async () => {
        setIsLocationLoading(true);
        try {
            const response = await axios.get(GET_COUNTRIES, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            setCountries(response.data.data);
            setIsLocationLoading(false);
        } catch (err) {
            setIsLocationLoading(false);
            if (!err.res) setGetCountryErr("Could not get countries list");
            else if (err.res?.status === 400)
                setGetCountryErr("Could not get countries list");
            else if (err.res?.status === 401)
                setGetCountryErr("Could not get countries list");
            else setGetCountryErr("Could not get countries list");
            // countryErrRef.current.focus();
        }
    };
    useEffect(() => {
        populateOptions();
    }, []);
    useEffect(() => {
        populateOptions();
        fetchRelationships(setRelationships, setLoading, token)
    }, []);
    return (
        <div className={`lsModal ${props.show ? 'showLsModal' : ''}`} onClick={props.modalHandler}>
            <div className='lsModalContent' onClick={e => e.stopPropagation()}>
                <div className='lsModalCloseBtn' onClick={props.modalHandler}>
                    <XCircleFill />
                </div>
                <div className='lsModalHeader'>
                    <h4 className='lsModalTitle paragraphBold'>Edit Family Members</h4>
                </div>
                <div className='lsModalBody'>
                    <form
                        className="formFields col-12 overflow-hidden"
                        onSubmit={handleSubmit}
                    >
                        <div className="row g-3 justify-content-center">
                            <div className="col-12 mb-3 mb-lg-4">
                                <label labelfor="title" className="form-label">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder="Name"
                                    className="form-control"
                                    value={name}
                                    onChange={handleChangeField(setName)}
                                />
                            </div>
                            <div className="col-12 mb-3 mb-lg-4">
                                <label labelfor="description" className="form-label">
                                    Bio
                                </label>
                                <input
                                    type="text"
                                    id="bio"
                                    name="bio"
                                    autoComplete="off"
                                    value={bio}
                                    onChange={handleChangeField(setBio)}
                                    placeholder="Bio"
                                    className="form-control"
                                />
                            </div>
                            <div className="col-12 mb-3 mb-md-4">
                                <label htmlFor="" className="mb-1 paragraphStandard">
                                    Gender
                                </label>
                                <select
                                    className="lsFormGender"
                                    name="gender"
                                    value={gender}
                                    onChange={handleChangeField(setGender)}
                                >
                                    <option></option>
                                    <option>Male</option>
                                    <option>Female</option>
                                </select>
                            </div>
                            <div className="col-12 mb-3 mb-md-4">

                                <label
                                    htmlFor="relationship"
                                    className="mb-1 paragraphStandard"
                                >
                                    RelationShip:
                                </label>
                                <select
                                    name="relationship"
                                    id="relationship"
                                    className="form-control findLocatoin"
                                    onChange={(e) => {
                                        setRelation_id(e.target.options[e.target.selectedIndex].id)
                                    }}
                                    value={relation_id}
                                >
                                    <option value="">Select</option>
                                    {getRelationships != null ? (
                                        getRelationships.map((data, i) => (
                                            <option
                                                key={i}
                                                id={data.relationship_id}
                                                value={data.relationship_id}
                                            >
                                                {data.name}
                                            </option>
                                        ))
                                    ) : (
                                        <>
                                            <option id="" value="">
                                                No Data Found
                                            </option>
                                        </>
                                    )}
                                </select>

                            </div>
                            <div className="col-12 mb-3 mb-lg-4">
                                <label labelfor="description" className="form-label">
                                    DOB
                                </label>
                                <input
                                    type="date"
                                    id="dob"
                                    name="dob"
                                    autoComplete="off"
                                    value={dob}
                                    onChange={handleChangeField(setDob)}
                                    placeholder="DOB"
                                    className="form-control"
                                />
                            </div>

                            <div className="col-12 mb-3 mb-lg-4">
                                <label labelfor="description" className="form-label">
                                    DOD
                                </label>
                                <input
                                    type="date"
                                    id="dod"
                                    name="dod"
                                    autoComplete="off"
                                    value={dod}
                                    onChange={handleChangeField(setDod)}
                                    placeholder="DOD"
                                    className="form-control"
                                />
                            </div>
                            <div className="col-12 mb-3 mb-md-4">

                                <label
                                    htmlFor="restplaceCountry"
                                    className="mb-1 paragraphStandard"
                                >
                                    Country of Restplace:
                                </label>
                                <select
                                    name="country"
                                    id="restplaceCountry"
                                    className="form-control findLocatoin"
                                    onChange={(e) => {
                                        handleCountryChange(e);
                                    }}
                                    value={country_loc_id}
                                >
                                    <option>Country of Restplace:</option>
                                    {countries != null ? (
                                        countries.map((country, i) => (
                                            <option
                                                key={i}
                                                id={country.location_id}
                                                value={country.location_id}
                                            >
                                                {country.location_title}
                                            </option>
                                        ))
                                    ) : (
                                        <>
                                            <option id="" value="">
                                                No Data Found
                                            </option>
                                        </>
                                    )}
                                </select>
                            </div>
                            <div className="col-12 mb-3 mb-md-4">

                                <label
                                    htmlFor="restplaceLocation"
                                    className="mb-1 paragraphStandard"
                                >
                                    Location of Restplace
                                </label>
                                {isLocationLoading ? <div style={{ textAlign: 'center' }}><CircularProgress size={20} /></div> :
                                    <div style={{ position: 'relative' }}>
                                        <select
                                            name="location"
                                            id="restplaceLocation"
                                            className="form-control findLocatoin"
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
                                        {(locations !== null && locations.length > 0) && <XCircleFill style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)' }} onClick={handleCancelClick} />}
                                    </div>}
                            </div>
                            {/* <ImageUpload setDisplayImage={setDisplayImage} /> */}
                            <div className="col-12">
                                <button
                                    className={`btnBase btnPrimary w-100 loginSubmitBtn mb-3 mb-lg-4`}
                                >
                                    Edit Family Member
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default UpdateFamilyModal;

// className={`btnBase btnPrimary w-100 loginSubmitBtn mb-3 mb-lg-4 ${!name ||
//     !bio || !dob
//     ? "btnDisabled"
//     : ""
//     }`}
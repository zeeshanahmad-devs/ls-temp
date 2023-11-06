import React, { useEffect, useState } from 'react';
// ICONS
import { PlusCircleFill, XCircleFill } from 'react-bootstrap-icons';
import { fetchRelationships, populateLocations, updateHumansapi, uploadImage } from '../../../api';
import sadGuy from "../../../Assets/img/sadGuy.jpg";
import Cookies from 'js-cookie';
import axios from "../../../Assets/Utils/api";
import { CircularProgress } from '@mui/material';
import ImageUpload from '../../../Components/UI/ImageUpload';
import { toast } from 'react-toastify';
const GET_COUNTRIES = "api/location/countries/";

const UpdateLifestoneModal = ({ modalHandler, show, data, setData }) => {
  const [lsFor, setLsFor] = useState("person");
  const [lsVeteran, setLsVeteran] = useState(false);
  const [countries, setCountries] = useState(null);
  const [myCountry, setMyCountry] = useState(null);
  const [country_loc_id, setCountry_loc_id] = useState('1521');
  const [getCountryErr, setGetCountryErr] = useState(null);
  const [locations, setLocations] = useState(null);
  const [subLocation, setSubLocation] = useState(null);
  const [resting_place_loc_id, setResting_place_loc_id] = useState(null);
  const [us_veteran, setUs_veteran] = useState("No");
  const [human_rank, setHuman_rank] = useState("");
  const [isLocationLoading, setIsLocationLoading] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [profileImageSrc, setProfileImageSrc] = useState(null);
  const [getRelationships, setRelationships] = useState(null);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  const [relation_id, setRelation_id] = useState(null);
  const [errors, setErros] = useState(null);
  const [display_image, setDisplayImage] = useState([]);
  const [imagesUrl, setImageUrl] = useState([]);

  // Cookies
  const token = Cookies.get("Token");
  const handleCheckVeteran = (e) => {
    if (e.target.value === "yes") {
      setData('us_veteran', 'yes')
      setLsVeteran(true);
    } else setLsVeteran(false);
  };
  const populateOptions = async () => {
    setIsLocationLoading(true);
    try {
      const response = await axios.get(GET_COUNTRIES, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setCountries(response.data.data);
    } catch (err) {
      if (!err.res) setGetCountryErr("Could not get countries list");
      else if (err.res?.status === 400)
        setGetCountryErr("Could not get countries list");
      else if (err.res?.status === 401)
        setGetCountryErr("Could not get countries list");
      else setGetCountryErr("Could not get countries list");
    }
  };

  // Life Cycles

  useEffect(() => {
    populateLocations(data?.resting_place_loc_id, setIsLocationLoading, setLocations, token);
  }, []);

  useEffect(() => {
    populateOptions();
    fetchRelationships(setRelationships, setLoading, token)
  }, []);
  const handleChange = (id, value) => {
    setData({
      ...data,
      [id]: value,
    })
  }
  // const handleImageUpload = (event) => {
  //   const file = event.target.files[0];
  //   setProfileImageSrc(event.target.result);
  //   const formData = new FormData();
  //   formData.append('image', file);
  //   uploadImage(formData, token, setProfileImage);
  // }

  const handleImageUpload = (e) => {
    const file = e.target.files
    setProfileImage(file);
  }
  useEffect(() => { }, [profileImage]);

  useEffect(() => {
    const originalImageUrls = Object.values(data?.humanImages).map((item) => item[60].image_url)
    setImageUrl(originalImageUrls);
  }, [data?.humanImages])

  const handleSubmitLifestoneForm = (e) => {
    e.preventDefault();
    if (
      !data?.human_id ||
      !data?.name ||
      !data?.dob ||
      !data?.dod ||
      !data?.gender ||
      !data?.bio ||
      !data?.obituary_cause ||
      !data?.prefered_charities ||
      !data?.name_of_cemetery ||
      !data?.us_veteran ||
      !data?.resting_place_loc_id
    ) {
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

    const payload = {
      "id": data?.human_id,
      "name": data?.name,
      "country_loc_id": 1,
      "dob": data?.dob,
      "dod": data?.dod,
      "gender": data?.gender,
      "bio": data?.bio,
      "obituary_cause": data?.obituary_cause,
      "prefered_charities": data?.prefered_charities,
      "name_of_cemetery": data?.name_of_cemetery,
      "us_veteran": data?.us_veteran,
      "human_rank": "Captain",
      "resting_place_loc_id": data?.resting_place_loc_id,
      relation_id,
      "display_image[]": display_image,
      'profile_image': profileImage[0]
    };
    updateHumansapi(payload, token, setErros);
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
    handleChange("resting_place_loc_id", countries[0].location_id)
    populateLocations(country_loc_id, setIsLocationLoading, setLocations, token);
  }
  return (
    <div className={`lsModal ${show ? 'showLsModal' : ''}`}>
      <div className='lsModalContent'>
        <div className='lsModalCloseBtn' onClick={modalHandler}>
          <XCircleFill />
        </div>
        <div className='lsModalHeader'>
          <h4 className='lsModalTitle paragraphBold'>Edit a Lifestone</h4>
        </div>
        <div className='lsModalBody'>
          <div className="createLsWrapper">
            <div className="row g-3 justify-content-center align-items-center">
              <form className="w-100 normalText" onSubmit={handleSubmitLifestoneForm}>
                <div className="col-12 mb-3 mb-md-4">
                  <div className="profileImgUpload">
                    <div className="profileUploadImg">
                      {/* <img
                        // src={profileImage ? profileImage?.original : (sadGuy)}
                        alt="profile"
                      /> */}
                      {data?.humanProfileImages && data.humanProfileImages[60]?.image_url !== null ? (
                        <img src={data?.humanProfileImages[60]?.image_url} alt="profile" />
                      ) : (
                        <img src={sadGuy} alt="profile" />
                      )}

                      <span className="uploadLsPicture">
                        <label className="uploadLsPicture" htmlFor="fileInput">
                          <PlusCircleFill />
                        </label>
                        <input
                          type="file"
                          id="fileInput"
                          style={{ display: 'none' }}
                          onChange={handleImageUpload}
                        />
                      </span>
                    </div>
                    <span className="ms-2 ms-sm-3 paragraphStandard">
                      Upload from gallery
                    </span>
                  </div>
                </div>
                {/* name */}
                <div className="col-12 mb-3 mb-md-4">
                  <label htmlFor="lsName" className="mb-1 paragraphStandard">
                    {"Name"}
                  </label>
                  <input
                    id="lsName"
                    type="text"
                    className="form-control w-100 paragraphStandard"
                    name="name"
                    placeholder="Name"
                    value={data?.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                  />
                </div>
                <div className="col-12 mb-3 mb-md-4">
                  <label htmlFor="lsdob" className="mb-1 paragraphStandard">
                    Date of birth
                  </label>
                  <input
                    id="lsdob"
                    type="date"
                    className="form-control w-100 paragraphStandard"
                    name="dob"
                    value={data?.dob}
                    onChange={(e) => handleChange('dob', e.target.value)}
                  />
                </div>
                {/* departure */}
                <div className="col-12 mb-3 mb-md-4">
                  <label htmlFor="lsdd" className="mb-1 paragraphStandard">
                    Departure Date{" "}
                    <span className="primaryText">&#40;Mandatory&#41;</span>
                  </label>
                  <input
                    id="lsdd"
                    type="date"
                    className="form-control w-100 paragraphStandard"
                    name="dod"
                    value={data?.dod}
                    onChange={(e) => handleChange('dod', e.target.value)}
                  />
                </div>
                {/* gender */}
                <div className="col-12 mb-3 mb-md-4">
                  <label htmlFor="" className="mb-1 paragraphStandard">
                    Gender
                  </label>
                  <select
                    className="lsFormGender"
                    name="gender"
                    value={data?.gender}
                    onChange={(e) => handleChange("gender", e.target.value)}
                  >
                    <option></option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
                {/* bio */}
                <div className="col-12 mb-3 mb-md-4">
                  <label htmlFor="lsBio" className="mb-1 paragraphStandard">
                    Bio
                  </label>
                  <textarea
                    id="lsBio"
                    name="bio"
                    rows="4"
                    cols="35"
                    className="form-control"
                    placeholder="In the memory of..."
                    value={data?.bio}
                    onChange={(e) => handleChange("bio", e.target.value)}
                  ></textarea>
                </div>
                <div className="col-12 mb-3 mb-md-4">
                  {/* <label htmlFor="lsRestingPlace" className="mb-1 paragraphStandard">Locate resting place</label> */}
                  {/* <input id='lsRestingPlace' type='text' className="form-control w-100 paragraphStandard" name='lsRestingPlace' placeholder='https://www.google.com/maps/dir//408' /> */}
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
                      setRelation_id(Number(e.target.options[e.target.selectedIndex].id))
                    }}
                  >
                    <option value="">Select</option>
                    {getRelationships != null ? (
                      getRelationships.map((data, i) => (
                        <option
                          key={i}
                          id={data.relationship_id}
                          value={data.name}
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
                {lsFor === "person" ? (
                  <>
                    {/* Obituary */}
                    <div className="col-12 mb-3 mb-md-4">
                      <label htmlFor="lsObituary" className="mb-1 paragraphStandard">
                        Obituary Text
                      </label>
                      <textarea
                        id="lsObituary"
                        name="obituary_cause"
                        rows="4"
                        cols="35"
                        className="form-control"
                        placeholder="In the memory of..."
                        value={data?.obituary_cause}
                        onChange={(e) => handleChange("obituary_cause", e.target.value)}
                      ></textarea>
                    </div>
                    {/* Charities */}
                    <div className="col-12 mb-3 mb-md-4">
                      <label htmlFor="lsCharities" className="mb-1 paragraphStandard">
                        Preferred Charities
                      </label>
                      <textarea
                        id="lsCharities"
                        name="preferred_charities"
                        rows="4"
                        cols="35"
                        className="form-control"
                        placeholder="Edhi"
                        value={data?.prefered_charities}
                        onChange={(e) => handleChange("prefered_charities", e.target.value)}
                      ></textarea>
                    </div>
                    {/* Cemetery */}
                    <div className="col-12 mb-3 mb-md-4">
                      <label htmlFor="lsCemetery" className="mb-1 paragraphStandard">
                        Name of Cemetery
                      </label>
                      <input
                        id="lsCemetery"
                        type="text"
                        className="form-control w-100 paragraphStandard"
                        name="name_of_cemetery"
                        value={data?.name_of_cemetery}
                        onChange={(e) => handleChange("name_of_cemetery", e.target.value)}
                      />
                    </div>
                    {/* Veteran */}
                    <div className="col-12 mb-3 mb-md-4 lsVeteran">
                      <p className="paragraphStandard mb-1">
                        US Veteran?{" "}
                        <span className="primaryText">&#40;Optional&#41;</span>
                      </p>
                      <span
                        className="mb-1 me-3 me-md-4 paragraphStandard"
                        onChange={handleCheckVeteran}
                      >
                        <input
                          id="lsVeteranNo"
                          type="radio"
                          defaultChecked
                          className="me-2"
                          name="us_veteran"
                          value="No"
                          onChange={(e) => setUs_veteran(e.target.value)}
                          style={{ cursor: "pointer" }}
                        />
                        <label htmlFor="lsVeteranNo">No</label>
                        <input
                          id="lsVeteranYes"
                          type="radio"
                          className="ms-3 me-2"
                          name="us_veteran"
                          value="Yes"
                          onChange={(e) => setUs_veteran(e.target.value)}
                          style={{ cursor: "pointer" }}
                        />
                        <label htmlFor="lsVeteranYes">Yes</label>
                      </span>

                      {lsVeteran ? (
                        <div className="w-100 mt-2">
                          <label htmlFor="" className="mb-1 paragraphStandard">
                            Rank
                          </label>
                          <select
                            className="lsFormGender"
                            name="human_rank"
                            value={data?.human_rank}
                            onChange={(e) => setHuman_rank(e.target.value)}
                          >
                            <option></option>
                            <option>Rank A</option>
                            <option>Rank B</option>
                            <option>Rank C</option>
                            <option>Rank D</option>
                          </select>
                        </div>
                      ) : null}
                    </div>
                  </>
                ) : null}
                {/* resting place */}
                <div className="col-12 mb-3 mb-md-4">
                  {/* <label htmlFor="lsRestingPlace" className="mb-1 paragraphStandard">Locate resting place</label> */}
                  {/* <input id='lsRestingPlace' type='text' className="form-control w-100 paragraphStandard" name='lsRestingPlace' placeholder='https://www.google.com/maps/dir//408' /> */}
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
                      handleCountryChange(e)
                    }}
                  >
                    {countries != null ? (
                      countries.map((country, i) => (
                        <option
                          key={i}
                          id={country.location_id}
                          value={country.location_title}
                        >
                          {country.location_title}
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
                <div className="col-12 mb-3 mb-md-4">
                  {/* <label htmlFor="lsRestingPlace" className="mb-1 paragraphStandard">Locate resting place</label> */}
                  {/* <input id='lsRestingPlace' type='text' className="form-control w-100 paragraphStandard" name='lsRestingPlace' placeholder='https://www.google.com/maps/dir//408' /> */}
                  <label
                    htmlFor="restplaceLocation"
                    className="mb-1 paragraphStandard"
                  >
                    Location of Restplace:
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
                          handleChange("resting_place_loc_id", e.target.options[e.target.selectedIndex].id)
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
                      {(locations !== null && locations.length > 0) && <XCircleFill style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)' }} onClick={handleCancelClick} />}</div>}
                </div>
                <ImageUpload setDisplayImage={setDisplayImage} />
                {/* {
                  image !== null && image?.original &&
                  <div className="col-12 mb-3 mb-md-4 profileImgUpload">
                    <div className="lsUploadedImg">
                      <img src={image?.original} alt="profile" />
                    </div>
                  </div>
                } */}
                <div className="col-12 mb-3 mb-md-4 profileImgUpload">
                  {
                    imagesUrl && imagesUrl.map((url, index) => {
                      return <div className="lsUploadedImg"> <img src={url} key={index} alt='' /> </div>
                    })
                  }
                </div>

                <div className="col-12 mb-3 mb-md-4 lsPrivacySettings mt-4 mt-md-5">
                  <h5>Privacy Setting</h5>
                  <p className="paragraphStandard">
                    Do you want to make your timeline public
                  </p>
                  <label
                    htmlFor="lsYes"
                    className="mb-1 me-3 me-md-4 paragraphStandard"
                  >
                    <input
                      id="lsYes"
                      type="radio"
                      defaultChecked
                      className="me-2"
                      name="public"
                    />
                    Yes
                  </label>
                  <label
                    htmlFor="lsNo"
                    className="mb-1 me-3 me-md-4 paragraphStandard"
                  >
                    <input id="lsNo" type="radio" className="me-2" name="public" />
                    No
                  </label>
                  <div className="col-12 mt-3 lsPrivacySettings">
                    <h6>Make your choice</h6>
                    <label
                      htmlFor="lsReviewYes"
                      className="mb-1 me-3 me-md-4 paragraphStandard"
                    >
                      <input
                        id="lsReviewYes"
                        type="radio"
                        defaultChecked
                        className="me-2"
                        name="review"
                      />
                      Review other users' posts before publishing
                    </label>
                    <label
                      htmlFor="lsReviewNo"
                      className="mb-1 me-3 me-md-4 paragraphStandard"
                    >
                      <input
                        id="lsReviewNo"
                        type="radio"
                        className="me-2"
                        name="review"
                      />
                      Open collaboration &#40;no approval required!&#41;
                    </label>
                  </div>
                </div>
                {errors && <div className="col-12 my-4" style={{ color: 'red' }}>{errors}</div>}
                <div className="col-12">
                  <button className="btnBase btnPrimary w-100">
                    Update Lifestone
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UpdateLifestoneModal
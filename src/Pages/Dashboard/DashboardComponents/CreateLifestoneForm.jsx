import React, { useEffect, useState } from "react";
import axios from "../../../Assets/Utils/api";
// IMAGES
import sadGuy from "../../../Assets/img/sadGuy.jpg";
import lifestoneImg from "../../../Assets/img/tanDog.jpg";
// ICONS
import Cookies from "js-cookie";
import { PlusCircleFill, XCircleFill } from "react-bootstrap-icons";
import { CircularProgress } from "@mui/material";
import { fetchRelationships, populateLocations, populateOptions, submitLifeStone, uploadImage } from "../../../api";
import Button from "@mui/material/Button";
import ArrowRight from "@mui/icons-material/ArrowRight";
import { Dropdown, DropdownMenuItem, DropdownNestedMenuItem } from "../../../Components/UI/DropDown";
import ImageUpload from "../../../Components/UI/ImageUpload";
import { toast } from 'react-toastify';

const GET_COUNTRIES = "api/location/countries/";
const HUMAN = "api/human/";
const PET = "api/pet/";

// COMPONENT FUNCTION
const CreateLifestoneForm = ({ onClose }) => {
  // States
  const [lsFor, setLsFor] = useState("pet");
  const [lsVeteran, setLsVeteran] = useState(false);
  const [countries, setCountries] = useState(null);
  const [myCountry, setMyCountry] = useState(null);
  const [country_loc_id, setCountry_loc_id] = useState(1521);
  const [getCountryErr, setGetCountryErr] = useState(null);
  const [locations, setLocations] = useState(null);
  const [subLocation, setSubLocation] = useState(null);
  const [resting_place_loc_id, setResting_place_loc_id] = useState(null);
  const [name, setName] = useState("");
  const [breed, setBreed] = useState("");
  const [dob, setDob] = useState("");
  const [dod, setDod] = useState("");
  const [gender, setGender] = useState("");
  const [bio, setBio] = useState("");
  const [obituary_cause, setObituary_cause] = useState("");
  const [prefered_charities, setPrefered_charities] = useState("");
  const [name_of_cemetery, setName_of_cemetery] = useState("");
  const [us_veteran, setUs_veteran] = useState("No");
  const [human_rank, setHuman_rank] = useState("");
  const [isLocationLoading, setIsLocationLoading] = useState(false);
  const [subLocations, setSubLocations] = useState(null);
  // const [profileImage, setProfileImage] = useState(null);
  const [profileImageSrc, setProfileImageSrc] = useState(null);
  const [image, setDisplayImage] = useState([]);
  const [relation_id, setRelation_id] = useState(null);
  const [getRelationships, setRelationships] = useState(null);
  const [loading, setLoading] = useState(false);
  const [profile_image, setProfileImage] = useState(null);

  // Cookies
  const token = Cookies.get("Token");
  // Handlers
  const handleLsFor = (e) => {
    setLsFor(e.target.value);
  };

  const handleCheckVeteran = (e) => {
    if (e.target.value === "yes") {
      setLsVeteran(true);
    } else setLsVeteran(false);
  };

  const handleSubmitLifestoneForm = (e) => {
    e.preventDefault();
    const isHuman = lsFor !== "pet";
    const anyFieldEmpty = isHuman
      ? !name || !country_loc_id || !dob || !dod || !gender || !bio || !relation_id || !resting_place_loc_id || !resting_place_loc_id?.length || !profile_image[0] || !image
      : !name || !country_loc_id || !dob || !dod || !gender || !bio || !resting_place_loc_id || !breed || !resting_place_loc_id?.length || !profile_image[0] || !image;

    if (anyFieldEmpty) {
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
    const bodyHuman = {
      name,
      country_loc_id,
      dob,
      dod,
      gender,
      bio,
      relation_id,
      obituary_cause,
      prefered_charities,
      name_of_cemetery,
      us_veteran,
      human_rank,
      resting_place_loc_id: resting_place_loc_id ?? locations[0].location_id,
      "display_image[]": image,
      'profile_image': profile_image[0]
    };

    const bodyPet = {
      name,
      country_loc_id,
      dob,
      dod,
      gender,
      bio,
      breed,
      resting_place_loc_id: resting_place_loc_id ?? locations[0].location_id,
      "display_image[]": image,
      'profile_image': profile_image[0]
    };
    let End_Point;
    let payload;
    if (lsFor === "pet") {
      End_Point = PET;
      payload = bodyPet;
    } else {
      End_Point = HUMAN;
      payload = bodyHuman;
    }
    submitLifeStone(End_Point, payload, setLsFor, setLsVeteran, setCountries, setMyCountry, setCountry_loc_id, setGetCountryErr, setLocations, setSubLocation, setResting_place_loc_id, setName, setBreed, setDob, setDod, setGender, setBio, setObituary_cause, setPrefered_charities, setName_of_cemetery, setUs_veteran, setHuman_rank, onClose, token)
  };

  // useEffect(() => {
  //   populateLocations(country_loc_id,setIsLocationLoading,setLocations,token);
  // }, []);

  useEffect(() => {
    populateOptions(setIsLocationLoading, setCountries, setGetCountryErr, token);
  }, []);
  useEffect(() => {
    fetchRelationships(setRelationships, setLoading, token)
  }, []);
  const menuItems = () => {
    let items = [];
    locations && locations?.length > 0 &&
      locations.map((location, ind) => {
        items.push(<DropdownNestedMenuItem
          label={location.location_title}
          key={ind}
          rightIcon={null}
          menu={[
            <DropdownMenuItem
              onClick={() => {
                console.log("clicked");
              }}
            >
              Document
            </DropdownMenuItem>,
            <DropdownMenuItem>
              <Button
                component="label"
                sx={{
                  color: "#000",
                  textTransform: "none",
                  fontSize: "1rem"
                }}
                variant="text"
              >
                From Markdown file
                <input
                  id="mdInput"
                  type="file"
                  accept={`.md`}
                  hidden
                  onChange={(e) => { }}
                />
              </Button>
            </DropdownMenuItem>,
            <DropdownMenuItem>
              <Button
                component="label"
                sx={{
                  color: "#000",
                  textTransform: "none",
                  fontSize: "1rem"
                }}
                variant="text"
              >
                From HTML file
                <input
                  id="mdInput"
                  type="file"
                  accept={`.html`}
                  hidden
                  onChange={(e) => { }}
                />
              </Button>
            </DropdownMenuItem>
          ]}
        />)
      })
    return items;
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

  useEffect(() => { }, [profile_image])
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


  // Jsx
  return (
    <div className="createLsWrapper">
      {/* <p
        ref={countryErrRef}
        className={getCountryErr ? "errmsg" : "offscreen"}
        aria-live="assertive"
      >
        {getCountryErr}
      </p> */}
      {/* <button className="p-3 btnBase btnPrimary" onClick={populateOptions}>
        get countries
      </button> */}
      <div className="row g-3 justify-content-center align-items-center">
        <form className="w-100 normalText" onSubmit={handleSubmitLifestoneForm}>
          {/* <label htmlFor="testing">testing</label>
          <select>
            {countries !== null
              ? countries.map((country) => (
                  <option>{country.location_title}</option>
                ))
              : null}
          </select> */}
          <h6 className="normalText">I am creating for11</h6>
          {/* Creating for */}
          <div className="col-12 mb-3 mb-md-4">
            <span
              className="mb-1 me-3 me-md-4 paragraphStandard"
              onChange={handleLsFor}
            >
              <input
                id="clsPet"
                type="radio"
                className="ms-3 me-2"
                name="pet"
                value="pet"
                checked={lsFor == 'pet'}
                style={{ cursor: "pointer" }}
              />
              <label htmlFor="clsPet" className="mb-1 paragraphStandard">
                Pet
              </label>
              <input
                id="clsPerson"
                type="radio"
                className="ms-3 me-2"
                name="family"
                checked={lsFor == 'person'}
                value="person"
                style={{ cursor: "pointer" }}
              />
              <label htmlFor="clsPerson" className="mb-1 paragraphStandard">
                Person
              </label>
            </span>
          </div>
          {/* Image Upload */}
          <div className="col-12 mb-3 mb-md-4">
            <div className="profileImgUpload">
              <div className="profileUploadImg">
                {/* <img
                  src={profileImage ? profileImage?.original : (sadGuy)}
                  alt="profile"
                /> */}
                {profile_image ? (
                  <img src={profile_image[0].name} alt="profile" />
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
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          {/* dob */}
          <div className="col-12 mb-3 mb-md-4">
            <label htmlFor="lsdob" className="mb-1 paragraphStandard">
              Date of birth
            </label>
            <input
              id="lsdob"
              type="date"
              className="form-control w-100 paragraphStandard"
              name="dob"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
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
              value={dod}
              onChange={(e) => setDod(e.target.value)}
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
              value={gender}
              onChange={(e) => setGender(e.target.value)}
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
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            ></textarea>
          </div>
          {lsFor === "person" ? (
            <>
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
                    setRelation_id(e.target.options[e.target.selectedIndex].id)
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
                  value={obituary_cause}
                  onChange={(e) => setObituary_cause(e.target.value)}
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
                  value={prefered_charities}
                  onChange={(e) => setPrefered_charities(e.target.value)}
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
                  value={name_of_cemetery}
                  onChange={(e) => setName_of_cemetery(e.target.value)}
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
                      value={human_rank}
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
          {lsFor === "pet" ? (
            <div className="col-12 mb-3 mb-md-4">
              <label htmlFor="petBreed" className="mb-1 paragraphStandard">
                Pet Breed{" "}
                <span className="primaryText">&#40;Optional&#41;</span>
              </label>
              <input
                id="petName"
                type="text"
                className="form-control w-100 paragraphStandard"
                name="breed"
                placeholder="Golden Retriever"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
              />
            </div>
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
                handleCountryChange(e);
              }}
            >
              <option>Country of Restplace:</option>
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


            {/* <Dropdown
          trigger={<div style={{background:'#D3D3D3', padding:'10px',cursor:'pointer'}}>Azad Kashmir</div>}
          menu={menuItems()}
        /> */}
          </div>
          {/* upload image */}
          {/* <div className="col-12 mb-3 mb-md-4">
            <label htmlFor="lsUploadImg" className="mb-1 paragraphStandard">
              Upload an image of monument to designate access point to legacy{" "}
            </label>
            <input
              id="lsUploadImg"
              type="file"
              className="form-control w-100 paragraphStandard"
              name="lsUploadImg"
            />
          </div> */}
          <ImageUpload setDisplayImage={setDisplayImage} display_image={image} />
          {/* Image Uploaded */}
          {
            image !== null && image?.original &&
            <div className="col-12 mb-3 mb-md-4 profileImgUpload">
              <div className="lsUploadedImg">
                <img src={image?.original} alt="profile" />
                {/* <span className="uploadedLsPicture">
                <XCircleFill />
              </span> */}
              </div>
            </div>
          }
          {/* Privary Setting */}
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
          <div className="col-12">
            <button className="btnBase btnPrimary w-100">
              Create Lifestone
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateLifestoneForm;

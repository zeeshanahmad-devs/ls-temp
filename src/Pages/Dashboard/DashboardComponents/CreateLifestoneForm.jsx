import React, { useEffect, useState } from "react";
import axios from "../../../Assets/Utils/api";
// IMAGES
import sadGuy from "../../../Assets/img/sadGuy.jpg";
import lifestoneImg from "../../../Assets/img/tanDog.jpg";
// ICONS
import Cookies from "js-cookie";
import { PlusCircleFill, XCircleFill } from "react-bootstrap-icons";

const GET_COUNTRIES = "api/location/countries/";
const GET_LOCATION = "api/location/sub-locations/";
const HUMAN = "api/human/";
const PET = "api/pet/";

// COMPONENT FUNCTION
const CreateLifestoneForm = () => {
  // States
  const [lsFor, setLsFor] = useState("pet");
  const [lsVeteran, setLsVeteran] = useState(false);
  const [countries, setCountries] = useState(null);
  const [myCountry, setMyCountry] = useState(null);
  const [country_loc_id, setCountry_loc_id] = useState(null);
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
  const [us_veteran, setUs_veteran] = useState("");
  const [human_rank, setHuman_rank] = useState("");

  // Refs
  resting_place_loc_id && console.log("id", resting_place_loc_id);

  // Cookies
  const token = Cookies.get("Token");

  // Handlers
  const handleLsFor = (e) => {
    console.log("lifestone for value: ", e.target.value);
    setLsFor(e.target.value);
  };

  const handleCheckVeteran = (e) => {
    if (e.target.value === "yes") {
      setLsVeteran(true);
    } else setLsVeteran(false);
  };

  const populateOptions = async () => {
    try {
      const response = await axios.get(GET_COUNTRIES, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      // console.log("Countires", response.data);
      setCountries(response.data.data);
    } catch (err) {
      console.log("ERROR", err.message);
      if (!err.res) setGetCountryErr("Could not get countries list");
      else if (err.res?.status === 400)
        setGetCountryErr("Could not get countries list");
      else if (err.res?.status === 401)
        setGetCountryErr("Could not get countries list");
      else setGetCountryErr("Could not get countries list");
      // countryErrRef.current.focus();
    }
  };

  const populateLocations = async () => {
    const countryID = 1521;
    console.log(`${GET_LOCATION}:${countryID}`);
    try {
      const response = await axios.get(`${GET_LOCATION}:${countryID}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("locations", response);
      setLocations(response.data.data);
    } catch (err) {
      console.log("error in location", err.response.status);
    }
  };

  // if (countries) console.log("countries data", countries[0]);

  const handleSubmitLifestoneForm = async (e) => {
    e.preventDefault();

    const bodyHuman = {
      name,
      country_loc_id,
      dob,
      dod,
      gender,
      bio,
      obituary_cause,
      prefered_charities,
      name_of_cemetery,
      us_veteran,
      human_rank,
      resting_place_loc_id,
    };

    const bodyPet = {
      name,
      country_loc_id,
      dob,
      dod,
      gender,
      bio,
      breed,
      resting_place_loc_id,
    };
    let End_Point;
    let body;
    if (lsFor == "pet") {
      End_Point = PET;
      body = bodyPet;
    } else {
      End_Point = HUMAN;
      body = bodyHuman;
    }

    try {
      let response = await axios.post(End_Point, body, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      console.log("LIFESTONE CREATED: ", response);
      setLsFor("pet");
      setLsVeteran(null);
      setCountries(null);
      setMyCountry(null);
      setCountry_loc_id(null);
      setGetCountryErr(null);
      setLocations(null);
      setSubLocation(null);
      setResting_place_loc_id(null);
      setName("");
      setBreed("");
      setDob("");
      setDod("");
      setGender("");
      setBio("");
      setObituary_cause("");
      setPrefered_charities("");
      setName_of_cemetery("");
      setUs_veteran("");
      setHuman_rank("");
    } catch (err) {
      console.log(err);
    }
  };

  // Life Cycles

  useEffect(() => {
    populateLocations();
  }, []);

  useEffect(() => {
    // populateOptions();
  }, []);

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
          <h6 className="normalText">I am creating for</h6>
          {/* Creating for */}
          <div className="col-12 mb-3 mb-md-4">
            <span
              className="mb-1 me-3 me-md-4 paragraphStandard"
              onChange={handleLsFor}
            >
              <input
                id="clsPet"
                type="radio"
                defaultChecked
                className="me-2"
                name="family"
                value="pet"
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
                <img
                  src={lsFor === "pet" ? lifestoneImg : sadGuy}
                  alt="profile"
                />
                <span className="uploadLsPicture">
                  <PlusCircleFill />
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
              {lsFor === "pet" ? "Pet Name" : "Name"}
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
          {/* breed */}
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
                    value="no"
                    onChange={(e) => setUs_veteran(e.target.value)}
                    style={{ cursor: "pointer" }}
                  />
                  <label htmlFor="lsVeteranNo">No</label>
                  <input
                    id="lsVeteranYes"
                    type="radio"
                    className="ms-3 me-2"
                    name="us_veteran"
                    value="yes"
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
                console.log(typeof e.target.options[e.target.selectedIndex].id);
                setCountry_loc_id(e.target.options[e.target.selectedIndex].id);
                setMyCountry(e.target.value);
              }}
            >
              {countries != null ? (
                countries.map((i, country) => (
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
                  <option id="1521" value="pakistan">
                    Pakistan
                  </option>
                  <option id="1522" value="usa">
                    USA
                  </option>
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
            <select
              name="location"
              id="restplaceLocation"
              className="form-control findLocatoin"
              onChange={(e) => {
                setResting_place_loc_id(
                  e.target.options[e.target.selectedIndex].id
                );
                setSubLocation(e.target.value);
              }}
            >
              {locations !== null ? (
                locations.map((i, location) => (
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
                    Garden Town
                  </option>
                  <option id="7" value="Gulberg">
                    Gulberg
                  </option>
                  <option id="8" value="Model Town">
                    Model Town
                  </option>
                </>
              )}
            </select>
          </div>
          {/* upload image */}
          <div className="col-12 mb-3 mb-md-4">
            <label htmlFor="lsUploadImg" className="mb-1 paragraphStandard">
              Upload an image of monument to designate access point to legacy{" "}
            </label>
            <input
              id="lsUploadImg"
              type="file"
              className="form-control w-100 paragraphStandard"
              name="lsUploadImg"
            />
          </div>
          {/* Image Uploaded */}
          <div className="col-12 mb-3 mb-md-4 profileImgUpload">
            <div className="lsUploadedImg">
              <img src={sadGuy} alt="profile" />
              <span className="uploadedLsPicture">
                <XCircleFill />
              </span>
            </div>
          </div>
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

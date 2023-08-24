import axios from "../Assets/Utils/api";
import Cookies from "js-cookie";
import { GET_LOCATION } from "../utils";
const token = Cookies.get("Token");

export const populateLocations = async (id = null, setIsLocationLoading, setLocations,token) => {
  const countryID = id ?? 1521;
  setIsLocationLoading(true);
  try {
    const response = await axios.get(`${GET_LOCATION}${countryID}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (response.status === 200) { // Check the status code for success
      setIsLocationLoading(false);
      setLocations(response.data.data);
    } else {
      // Handle error here
      console.error("Error fetching locations:", response.data);
      setIsLocationLoading(false);
    }
  } catch (err) {
    // Handle error
    console.error("Error fetching locations:", err);
    setIsLocationLoading(false);
  }
};

export const submitLifeStone = async (endPoint,payload,setLsFor,setLsVeteran,setCountries,setMyCountry,setCountry_loc_id,setGetCountryErr,setLocations,setSubLocation,setResting_place_loc_id,setName,setBreed,setDob,setDod,setGender,setBio,setObituary_cause,setPrefered_charities,setName_of_cemetery,setUs_veteran,setHuman_rank,onClose) =>{
    try {
        let response = await axios.post(endPoint, payload, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });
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
        onClose();
      } catch (err) {
      }
}
export const fetchHumans = async (setHumanData,setLoading,token) => {
    setLoading(true);
    try {
      const response = await axios.get('api/humans/', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if(response){
        setLoading(false);
        setHumanData(response.data.data)
      }
    } catch (err) {
    }
  };

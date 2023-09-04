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

export const submitLifeStone = async (endPoint,payload,setLsFor,setLsVeteran,setCountries,setMyCountry,setCountry_loc_id,setGetCountryErr,setLocations,setSubLocation,setResting_place_loc_id,setName,setBreed,setDob,setDod,setGender,setBio,setObituary_cause,setPrefered_charities,setName_of_cemetery,setUs_veteran,setHuman_rank,onClose,token) =>{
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
        window.location.reload();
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
  export const fetchPets = async (setData,setLoading,token) => {
    setLoading(true);
    try {
      const response = await axios.get('api/pets/', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if(response){
        setLoading(false);
        setData(response.data.data)
      }
    } catch (err) {
    }
  };
  export const fetchLifeStonesStatusUsers = async (setHumanData,setLoading,token,status) => {
    setLoading(true);
    try {
      const response = await axios.get(`api/humans/?status=${status}`, {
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
  export const deleteHumansapi = async (id,token) => {
    // setLoading(true);
    try {
      const response = await axios.delete(`api/humans/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if(response){
        // setLoading(false);
        // setHumanData(response.data.data);

        window.location.reload();
      }
    } catch (err) {
    }
  };
  export const deletePetsapi = async (id,token) => {
    // setLoading(true);
    try {
      const response = await axios.delete(`api/pets/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if(response){
        // setLoading(false);
        // setHumanData(response.data.data);

        window.location.reload();
      }
    } catch (err) {
    }
  };
  export const updateHumansapi = async (data,token) => {
    // setLoading(true);
    try {
      const response = await axios.put(`api/human/`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if(response){
        // setLoading(false);
        // setHumanData(response.data.data);

        window.location.reload();
      }
    } catch (err) {
    }
  };
  export const updatePetsapi = async (data,token) => {
    // setLoading(true);
    try {
      const response = await axios.put(`api/pet/`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if(response){
        // setLoading(false);
        // setHumanData(response.data.data);

        window.location.reload();
      }
    } catch (err) {
    }
  };


  export const fetchUsers = async (setUsers,setLoading,token) => {
    setLoading(true);
    try {
      const response = await axios.get('api/user/roles', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if(response){
        setLoading(false);
        setUsers(response.data.data.data)
      }
    } catch (err) {
    }
  };

  export const uploadImage = async (data,token,setImage) => {
    // setLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };
      const response = await axios.post('api/users/upload-image/', data, {
        headers: headers,
      })
      if(response){
        // setLoading(false);
        setImage(response.data.data.images);
        // console.log(response.data.data.images)
      }
    } catch (err) {
    }
  };
  export const handleOtp = async (data,token,navigate,setErr) => {
    // setLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };
      const response = await axios.put('api/users/user-otp-verification/', data, {
        headers: headers,
      })
      if(response){
        navigate('/login');
        sessionStorage.removeItem('email');
      }
    } catch (err) {
      if(err.response.status === 401){
        return setErr('Something wrong in email')
      }else{
      return setErr(err.response.data.errors)}
    }
  };

  export const handlePasswordRecoveryApi = async (data,token,navigate,setErr) => {
    // setLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };
      const response = await axios.post('api/users/reset-password/', data, {
        headers: headers,
      })
      if(response){
        navigate('/enter-password');
      }
    } catch (err) {
      setErr(err.response.data.errors)
    }
  };

  export const handleUpdatePasswordApi = async (data,token,navigate,setErr) => {
    // setLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };
      const response = await axios.put('api/users/update-password/', data, {
        headers: headers,
      })
      if(response){
        navigate('/login');
        console.log(response.data,'response')
      }
    } catch (err) {
      setErr(err.response.data.errors)
    }
  };

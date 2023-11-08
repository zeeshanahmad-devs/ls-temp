import axios from "../Assets/Utils/api";
import { GET_LOCATION } from "../utils";
import { Snackbar } from "@mui/material";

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
      if(response?.data?.data.length > 0 ){
        setLocations(response.data.data);
      }else {
        setLocations(prev => prev);
        <Snackbar
          autoHideDuration={2000}
          message="No Data Found"
        />
      }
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
            "Content-Type": "multipart/form-data",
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
  export const fetchSingleHumans = async (id,setHumanData,setLoading,token,show) => {
    setLoading(true);
    try {
      const response = await axios.get(`api/humans/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if(response){
        setLoading(false);
        setHumanData(response.data.data);
        show();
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
  export const fetchSinglePet = async (id,setData,setLoading,token,show) => {
    setLoading(true);
    try {
      const response = await axios.get(`api/pets/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if(response){
        setLoading(false);
        setData(response.data.data);
        show();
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
  export const fetchLifeStonesStatusPets = async (setHumanData,setLoading,token,status) => {
    setLoading(true);
    try {
      const response = await axios.get(`api/pets/?status=${status}`, {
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
  export const updateHumansapi = async (data,token,setErros) => {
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
      setErros(err.response.data.message)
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

  export const handlePasswordRecoveryApi = async (data,token,navigate,setErr,setSuccess) => {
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
        setSuccess(true);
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
        // console.log(response.data,'response')
      }
    } catch (err) {
      setErr(err.response.data.errors)
    }
  };
  export const fetchMemories = async (setData,setLoading,token,type) => {
    setLoading(true);
    try {
      const response = await axios.get(`api/memories/?type=${type}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if(response){
        setLoading(false);
        setData(response.data.data)
      }
    } catch (err) {
      setLoading(false);
    }
  };

  export const fetchAllMemories = async (setData, setLoading, token) => {
    setLoading(true);
    try {
        const responseHumans = await axios.get(`api/memories/?type=human`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        const responsePets = await axios.get(`api/memories/?type=pets`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (responseHumans && responsePets) {
            setLoading(false);
            const allMemories = [...responseHumans.data.data, ...responsePets.data.data];
            setData(allMemories);
        }
    } catch (err) {
        setLoading(false);
    }
};
// Fetch memories status
export const fetchMemoriesStatus = async (setData, setLoading, token) => {
  setLoading(true);
  try {
      const responseHumans = await axios.get(`api/memories/?type=human&status={status}`, {
          headers: {
              Authorization: `Bearer ${token}`,
          },
      });

      const responsePets = await axios.get(`api/memories/?type=pets&status={status}`, {
          headers: {
              Authorization: `Bearer ${token}`,
          },
      });

      if (responseHumans && responsePets) {
          setLoading(false);
          const allMemories = [...responseHumans.data.data, ...responsePets.data.data];
          setData(allMemories);
      }
  } catch (err) {
      setLoading(false);
  }
};

  export const createMemoryApi = async (payload,token) => {
    // setLoading(true);
    try {
      const response = await axios.post(`api/memories`,
      payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
     
      if(response){
        // setLoading(false);
        window.location.reload();
      }
    } catch (err) {
      // setLoading(false);
    }
  };
  export const updateMemoryApi = async (id,payload,token) => {
    try {
      const response = await axios.put(`api/memories/${id}`,
      payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      if(response){
        // setLoading(false);
        window.location.reload();
      }
    } catch (err) {
      // setLoading(false);
    }
  };
  export const deleteMemoryApi = async (id,token) => {
    // setLoading(true);
    try {
      const response = await axios.delete(`api/memories/${id}`,
       {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if(response){
        // setLoading(false);
        window.location.reload();
      }
    } catch (err) {
      // setLoading(false);
    }
  };
  export const fetchRelationships = async (setData,setLoading,token) => {
    setLoading(true);
    try {
      const response = await axios.get(`api/relations`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if(response){
        setLoading(false);
        setData(response.data.data)
      }
    } catch (err) {
      setLoading(false);
    }
  };
  export const addUserByAdminApi = async (payload,setErrors,token,close) => {
    // setLoading(true);
    try {
      const response = await axios.post(`api/admin/users/`,
      payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if(response){
        // setLoading(false);
        window.location.reload();
        close();
      }
    } catch (err) {
      // setLoading(false);
      setErrors(err.response.data.message)
    }
  };
  export const updateProfilePublic = async (id,data,token,setOpen) => {
    try {
      const response = await axios.put(`/api/update/profile/${id}`,data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if(response){
        setOpen(false);
        window.location.reload();
      }
    } catch (err) {
    }
  };

  export const changeStoneStatus = async (id,data,setOpen,setIsButtonDisabled,token) => {
    try {
      const response = await axios.put(`/api/admin/human/review/${id}`,data, {
        headers: {
           Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });
      setIsButtonDisabled(true);
      if(response){
        setOpen(false);
        setIsButtonDisabled(false);
        window.location.reload();
      }
    } catch (err) {
    }
  };

  export const fetchFamilyMembers = async (setFamilyMembers,token,setIsloading) => {
    try {
      setIsloading(true);
      const response = await axios.get(`/api/family-members`, {
        headers: {
           Authorization: `Bearer ${token}`,
        },
      });
      if(response){
        setIsloading(false);
        setFamilyMembers(response.data)
        // window.location.reload();
      }
    } catch (err) {
    }
  };

  export const addFamilyMember = async (data,token) => {
    try {
      // setIsloading(true);
      const response = await axios.post(`/api/family-member`,data, {
        headers: {
           Authorization: `Bearer ${token}`,
        },
      });
      if(response){
        window.location.reload();
      }
    } catch (err) {
    }
  };

  export const updateFamilyMember = async (data,token) => {
    try {
      // setIsloading(true);
      const response = await axios.put(`/api/family-member`,data, {
        headers: {
           Authorization: `Bearer ${token}`,
        },
      });
      if(response){
        window.location.reload();
      }
    } catch (err) {
    }
  };

  export const search = async (setSearchData,data,type,token,setIsloading) => {
    try {
      setIsloading(true)
      const response = await axios.get(`/api/search-stones/?type=${type}`,data,{
        headers: {
          Authorization: `Bearer ${token}`,
       },
      })
      if(response){
        setIsloading(false)
        setSearchData(response?.data?.data);
        // window.location.reload();
      }
    } catch (err) {
    }
  };

  export const fetchHumanDetailById = async (setSearchData,id,token) => {
    try {

      const response = await axios.get(`/api/humans/${id}`,{
        headers: {
          Authorization: `Bearer ${token}`,
       },
      })
      if(response){
        setSearchData(response?.data?.data);
        // window.location.reload();
      }
    } catch (err) {
    }
  };

  export const fetchPetDetailById = async (setSearchData,id,token) => {
    try {

      const response = await axios.get(`/api/pets/${id}`,{
        headers: {
          Authorization: `Bearer ${token}`,
       },
      })
      if(response){
        setSearchData(response?.data?.data);
        // window.location.reload();
      }
    } catch (err) {
    }
  };
  export const fetchMemoriesById = async (setMemoryData,id,type,token) => {
    try {

      const response = await axios.get(`api/memories/stone/${id}/?type=${type}`,{
        headers: {
          Authorization: `Bearer ${token}`,
       },
      })
      if(response){
        setMemoryData(response?.data?.data);
        // window.location.reload();
      }
    } catch (err) {
    }
  };

  export const updateMemoryStatus = async (id,data,token) => {
    try {

      const response = await axios.put(`/api/admin/memory/review/${id}/`,data,{
        headers: {
          Authorization: `Bearer ${token}`,
       },
      })
      if(response){
        window.location.reload();
      }
    } catch (err) {
    }
  };

  export const populateOptions = async (setIsLocationLoading,setCountries,setGetCountryErr,token) => {
    setIsLocationLoading(true);
    try {
        const response = await axios.get('api/location/countries/', {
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

export const fetchAllUsers = async (setUserData,setIsLoading,token) => {
  setIsLoading(true)
  try {
    const response = await axios.get(`api/users`,{
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
     },
    });
    if(response){
      setIsLoading(false);
      setUserData(response?.data?.data)
    }
  } catch (err) {
  }
};
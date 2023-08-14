// REACT
import { useEffect, useRef, useState } from "react";
// UTILS
import Cookies from "js-cookie";
import axios from "../../../Assets/Utils/api";

const END_POINT = "api/users/upload-image/";

// COMPONENT FUNCTION
const UploadPicture = (props) => {
  // States
  const [selectedFile, setSelectedFile] = useState(null);
  const [success, setSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errMsg, setErrMsg] = useState("");

  // Refs
  const errRef = useRef();
  const okRef = useRef();

  // Cookies
  const token = Cookies.get("Token");

  // Handlers

  const handleFileSelect = (event) => {
    setSelectedFile(event.target.files[0]);
  };

  const handleSubmitPicture = async (e) => {
    e.preventDefault();
    if (selectedFile) {
      const formData = new FormData();
      formData.append("image", selectedFile);
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      };
      try {
        const response = await axios.post(END_POINT, formData, config);
        console.log(response);
        if (response.status === 200) {
          setSuccessMsg(response.data.message);
          setSuccess(response.data.success);
          Cookies.set("profilePicture", response.data.data.images.original, {});
          okRef.current.focus();
        }
      } catch (err) {
        console.log("ERROR", err.message);
        if (!err.res) setErrMsg("No Server Response");
        else if (err.res?.status === 400) setErrMsg("Invalid File");
        else if (err.res?.status === 401) setErrMsg("Unauthorized");
        else setErrMsg("Failed to upload");
        errRef.current.focus();
      }
    }
  };

  // Life Cycles

  useEffect(() => {
    setErrMsg("");
  }, [selectedFile]);

  // Jsx
  return (
    <form action="" onSubmit={handleSubmitPicture}>
      <p
        ref={errRef}
        className={errMsg ? "errmsg" : "offscreen"}
        aria-live="assertive"
      >
        {errMsg}
      </p>
      <p
        ref={okRef}
        className={success ? "okmsg" : "offscreen"}
        aria-live="assertive"
      >
        {successMsg}
      </p>
      <label htmlFor="uploadPicture" className="paragraphStandard">
        Upload Picture
      </label>
      <input
        type="file"
        name="uploadPicture"
        id="uploadPicture"
        className="form-control paragraphStandard mb-3 updateProfilePicture"
        onChange={handleFileSelect}
      />
      <button
        className={`btnBase btnPrimary w-100 ${
          selectedFile === null ? "btnDisabled" : ""
        }`}
      >
        Save
      </button>
    </form>
  );
};

export default UploadPicture;

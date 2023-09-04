import React, { useState } from 'react';
import { uploadImage } from '../../api';
import Cookies from 'js-cookie';
import Button from '@mui/material/Button';

function ImageUpload({setImage}) {
  const [selectedImage, setSelectedImage] = useState(null);
  const token = Cookies.get("Token");

  const handleImageChange = (event) => {
    setSelectedImage(event.target.files[0]);
  };

  const handleImageUpload = async () => {
    if (selectedImage) {
      const formData = new FormData();
      formData.append('image', selectedImage);
      uploadImage(formData,token,setImage);
    }
  };

  return (
    <div>
      {/* <input type="file" accept="image/*" onChange={handleImageChange} />
      <button onClick={handleImageUpload}>Upload Image</button> */}

      <div className="col-12 mb-3 mb-md-4">
            <label htmlFor="lsUploadImg" className="mb-1 paragraphStandard">
              Upload image
            </label>
            <div style={{display:'flex'}}>
            <input
              id="lsUploadImg"
              type="file"
              className="form-control w-100 paragraphStandard"
              name="lsUploadImg"
              onChange={handleImageChange}
            />
            <Button variant="contained" onClick={handleImageUpload}>Upload</Button>
            </div>
          </div>
    </div>
  );
}

export default ImageUpload;

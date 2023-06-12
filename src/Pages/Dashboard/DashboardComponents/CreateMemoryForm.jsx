import React from 'react';
// ICONS
import { XCircleFill } from 'react-bootstrap-icons';
// COMPONENTS
// IMAGES
import sadGuy from "../../../Assets/img/sadGuy.jpg";
import { Link } from 'react-router-dom';


// COMPONENT FUNCTION
const CreateMemoryForm = () => {
  // States

  // Handlers


  // Jsx
  return (
    <div className='createLsWrapper'>
      <div className='row g-3 justify-content-center align-items-center'>
        <form className='w-100 normalText'>
          {/* upload image */}
          <div className='col-12 mb-3 mb-md-4'>
            <label htmlFor="cMUploadImg" className="mb-1 paragraphStandard">Upload Image</label>
            <input id='cMUploadImg' type='file' className="form-control w-100 paragraphStandard" name='cMUploadImg' />
          </div>
          {/* Image Uploaded */}
          <div className='col-12 mb-3 mb-md-4 profileImgUpload'>
            <div className='row g-3'>
              <div className='col-auto'>
                <div className='lsUploadedImg'>
                  <img src={sadGuy} alt='profile' />
                  <span className='uploadedLsPicture'>
                    <XCircleFill />
                  </span>
                </div>
              </div>
              <div className='col-auto'>
                <div className='lsUploadedImg'>
                  <img src={sadGuy} alt='profile' />
                  <span className='uploadedLsPicture'>
                    <XCircleFill />
                  </span>
                </div>
              </div>
              <div className='col-auto'>
                <div className='lsUploadedImg'>
                  <img src={sadGuy} alt='profile' />
                  <span className='uploadedLsPicture'>
                    <XCircleFill />
                  </span>
                </div>
              </div>
            </div>
          </div>
          {/* Title of memory */}
          <div className='col-12 mb-3 mb-md-4'>
            <label htmlFor="cMTitle" className="mb-1 paragraphStandard">Title of memory</label>
            <input id='cMTitle' type='text' className="form-control w-100 paragraphStandard" name='cMTitle' placeholder=' Hazel&#39;s 5th birthday party' />
          </div>
          {/* Departure */}
          <div className='col-12 mb-3 mb-md-4'>
            <label htmlFor="cMCaptureD" className="mb-1 paragraphStandard">Captured date</label>
            <input id='cMCaptureD' type='date' className="form-control w-100 paragraphStandard" name='cMCaptureD' />
          </div>
          {/* Description */}
          <div className='col-12 mb-3 mb-md-4'>
            <label htmlFor="cMDescription" className="mb-1 paragraphStandard">Description</label>
            <textarea id="cMDescription" name="cMDescription" rows="4" cols="35" className='form-control' placeholder='He was the most...'></textarea>
          </div>
          {/* resting place */}
          <div className='col-12 mb-3 mb-md-4'>
            <label htmlFor="cMGeolocation" className="mb-1 paragraphStandard">Locating: geolocation URL entry</label>
            <input id='cMGeolocation' type='text' className="form-control w-100 paragraphStandard" name='cMGeolocation' placeholder='https://www.google.com/maps/dir//408' />
          </div>
        </form>
        <div className='col-12'>
          <Link to="/under-review">
            <button className='btnBase btnPrimary w-100'>Create moment</button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CreateMemoryForm
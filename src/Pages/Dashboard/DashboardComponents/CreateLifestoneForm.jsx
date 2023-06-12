import React, { useState } from 'react';
// IMAGES
import lifestoneImg from "../../../Assets/img/tanDog.jpg";
import sadGuy from "../../../Assets/img/sadGuy.jpg";
// ICONS
import { PlusCircleFill, XCircleFill } from 'react-bootstrap-icons';


// COMPONENT FUNCTION
const CreateLifestoneForm = () => {
  // States
  const [lsFor, setLsFor] = useState("pet");
  const [lsVeteran, setLsVeteran] = useState(false);

  // Handlers
  const handleLsFor = e => {
    console.log("lifestone for value: ", e.target.value)
    setLsFor(e.target.value);
  }

  const handleCheckVeteran = (e) => {
    if (e.target.value === 'yes') {
      setLsVeteran(true);
    } else setLsVeteran(false);
  }

  // Jsx
  return (
    <div className='createLsWrapper'>
      <div className='row g-3 justify-content-center align-items-center'>
        <form className='w-100 normalText'>
          <h6 className='normalText'>I am creating for</h6>
          {/* Creating for */}
          <div className='col-12 mb-3 mb-md-4'>
            <span className="mb-1 me-3 me-md-4 paragraphStandard" onChange={handleLsFor}>
              <input id='clsPet' type='radio' defaultChecked className="me-2" name='family' value="pet" style={{ cursor: "pointer" }} />
              <label htmlFor="clsPet" className="mb-1 paragraphStandard">
                Pet
              </label>
              <input id='clsPerson' type='radio' className="ms-3 me-2" name='family' value="person" style={{ cursor: "pointer" }} />
              <label htmlFor="clsPerson" className="mb-1 paragraphStandard">
                Person
              </label>
            </span>
          </div>
          {/* Image Upload */}
          <div className='col-12 mb-3 mb-md-4'>
            <div className='profileImgUpload'>
              <div className='profileUploadImg'>
                <img src={lsFor === "pet" ? lifestoneImg : sadGuy} alt='profile' />
                <span className='uploadLsPicture'>
                  <PlusCircleFill />
                </span>
              </div>
              <span className='ms-2 ms-sm-3 paragraphStandard'>Upload from gallery</span>
            </div>
          </div>
          {/* name */}
          <div className='col-12 mb-3 mb-md-4'>
            <label htmlFor="lsName" className="mb-1 paragraphStandard">{
              lsFor === "pet" ? "Pet Name" : "Name"
            }</label>
            <input id='lsName' type='text' className="form-control w-100 paragraphStandard" name='lsName' placeholder='Name' />
          </div>
          {/* breed */}
          {lsFor === "pet" ?
            (
              <div className='col-12 mb-3 mb-md-4'>
                <label htmlFor="petBreed" className="mb-1 paragraphStandard">Pet Breed <span className='primaryText'>&#40;Optional&#41;</span></label>
                <input id='petName' type='text' className="form-control w-100 paragraphStandard" name='petBreed' placeholder='Golden Retriever' />
              </div>
            ) : null
          }
          {/* dob */}
          <div className='col-12 mb-3 mb-md-4'>
            <label htmlFor="lsdob" className="mb-1 paragraphStandard">Date of birth</label>
            <input id='lsdob' type='date' className="form-control w-100 paragraphStandard" name='lsDob' />
          </div>
          {/* departure */}
          <div className='col-12 mb-3 mb-md-4'>
            <label htmlFor="lsdd" className="mb-1 paragraphStandard">Departure Date <span className='primaryText'>&#40;Mandatory&#41;</span></label>
            <input id='lsdd' type='date' className="form-control w-100 paragraphStandard" name='lsDeparture' />
          </div>
          {/* gender */}
          <div className='col-12 mb-3 mb-md-4'>
            <label htmlFor="" className="mb-1 paragraphStandard">Gender</label>
            <select className='lsFormGender'>
              <option></option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>
          {/* bio */}
          <div className='col-12 mb-3 mb-md-4'>
            <label htmlFor="lsBio" className="mb-1 paragraphStandard">Bio</label>
            <textarea id="lsBio" name="bio" rows="4" cols="35" className='form-control' placeholder='In the memory of...'></textarea>
          </div>
          {
            lsFor === "person" ? (
              <>
                {/* Obituary */}
                <div className='col-12 mb-3 mb-md-4'>
                  <label htmlFor="lsObituary" className="mb-1 paragraphStandard">Obituary Text</label>
                  <textarea id="lsObituary" name="Obituary" rows="4" cols="35" className='form-control' placeholder='In the memory of...'></textarea>
                </div>
                {/* Charities */}
                <div className='col-12 mb-3 mb-md-4'>
                  <label htmlFor="lsCharities" className="mb-1 paragraphStandard">Preferred Charities</label>
                  <textarea id="lsCharities" name="preferred-charities" rows="4" cols="35" className='form-control' placeholder='Edhi'></textarea>
                </div>
                {/* Cemetery */}
                <div className='col-12 mb-3 mb-md-4'>
                  <label htmlFor="lsCemetery" className="mb-1 paragraphStandard">Name of Cemetery</label>
                  <input id='lsCemetery' type='text' className="form-control w-100 paragraphStandard" name='cemetery' />
                </div>
                {/* Veteran */}
                <div className='col-12 mb-3 mb-md-4 lsVeteran'>
                  <p className='paragraphStandard mb-1'>US Veteran? <span className='primaryText'>&#40;Optional&#41;</span></p>
                  <span className="mb-1 me-3 me-md-4 paragraphStandard" onChange={handleCheckVeteran}>
                    <input id='lsVeteranNo' type='radio' defaultChecked className="me-2" name='veteran' value="no" style={{ cursor: "pointer" }} />
                    <label htmlFor='lsVeteranNo'>
                      No
                    </label>
                    <input id='lsVeteranYes' type='radio' className="ms-3 me-2" name='veteran' value="yes" style={{ cursor: "pointer" }} />
                    <label htmlFor='lsVeteranYes'>
                      Yes
                    </label>
                  </span>

                  {
                    lsVeteran ? (
                      <div className='w-100 mt-2'>
                        <label htmlFor="" className="mb-1 paragraphStandard">Rank</label>
                        <select className='lsFormGender'>
                          <option></option>
                          <option>Rank A</option>
                          <option>Rank B</option>
                          <option>Rank C</option>
                          <option>Rank D</option>
                        </select>
                      </div>
                    ) : null
                  }
                </div>
              </>
            ) : null
          }
          {/* resting place */}
          <div className='col-12 mb-3 mb-md-4'>
            <label htmlFor="lsRestingPlace" className="mb-1 paragraphStandard">Locate resting place</label>
            <input id='lsRestingPlace' type='text' className="form-control w-100 paragraphStandard" name='lsRestingPlace' placeholder='https://www.google.com/maps/dir//408' />
          </div>
          {/* upload image */}
          <div className='col-12 mb-3 mb-md-4'>
            <label htmlFor="lsUploadImg" className="mb-1 paragraphStandard">Upload an image of monument to designate access point to legacy </label>
            <input id='lsUploadImg' type='file' className="form-control w-100 paragraphStandard" name='lsUploadImg' />
          </div>
          {/* Image Uploaded */}
          <div className='col-12 mb-3 mb-md-4 profileImgUpload'>
            <div className='lsUploadedImg'>
              <img src={sadGuy} alt='profile' />
              <span className='uploadedLsPicture'>
                <XCircleFill />
              </span>
            </div>
          </div>
          {/* Privary Setting */}
          <div className='col-12 mb-3 mb-md-4 lsPrivacySettings mt-4 mt-md-5'>
            <h5>Privacy Setting</h5>
            <p className='paragraphStandard'>Do you want to make your timeline public</p>
            <label htmlFor="lsYes" className="mb-1 me-3 me-md-4 paragraphStandard">
              <input id='lsYes' type='radio' defaultChecked className="me-2" name='public' />
              Yes
            </label>
            <label htmlFor="lsNo" className="mb-1 me-3 me-md-4 paragraphStandard">
              <input id='lsNo' type='radio' className="me-2" name='public' />
              No
            </label>
            <div className='col-12 mt-3 lsPrivacySettings'>
              <h6>Make your choice</h6>
              <label htmlFor="lsReviewYes" className="mb-1 me-3 me-md-4 paragraphStandard">
                <input id='lsReviewYes' type='radio' defaultChecked className="me-2" name='review' />
                Review other users' posts before publishing
              </label>
              <label htmlFor="lsReviewNo" className="mb-1 me-3 me-md-4 paragraphStandard">
                <input id='lsReviewNo' type='radio' className="me-2" name='review' />
                Open collaboration &#40;no approval required!&#41;
              </label>
            </div>
          </div>
        </form>
        <div className='col-12'>
          <button className='btnBase btnPrimary w-100'>Create Lifestone</button>
        </div>
      </div>
    </div>
  )
}

export default CreateLifestoneForm
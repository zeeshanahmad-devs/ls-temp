import React, { useState } from 'react';
import { XCircleFill } from 'react-bootstrap-icons';
import ImageUpload from '../../../Components/UI/ImageUpload';
import { createMemoryApi } from '../../../api';
import Cookies from 'js-cookie';
import { toast } from 'react-toastify';

const CreateMemoryModal = props => {
  const token = Cookies.get("Token");
  const [title, setTitle] = useState(null);
  const [description, setDescription] = useState(null);
  const [memoryCreation, setMemoryCreation] = useState(null)
  const [display_image, setDisplayImage] = useState([]);

  const handleChangeField = (setState) => (e) => setState(e.target.value);


  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = {
      "type": props.title === 'Human' ? 'human' : 'pets',
      "lifestone_id": props.title === 'Human' ? props.selectedData?.human_id : props.selectedData?.pet_id,
      "title": title,
      "description": description,
      "memory_creation": memoryCreation,
      "display_image[]": display_image,
    }
    if (
      !title ||
      !description ||
      !memoryCreation ||
      !display_image ||
      (!props.selectedData?.human_id && !props.selectedData?.pet_id)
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
    createMemoryApi(body, token)
  };

  return (
    <div className={`lsModal ${props.show ? 'showLsModal' : ''}`} onClick={props.modalHandler}>
      <div className='lsModalContent' onClick={e => e.stopPropagation()}>
        <div className='lsModalCloseBtn' onClick={props.modalHandler}>
          <XCircleFill />
        </div>
        <div className='lsModalHeader'>
          <h4 className='lsModalTitle paragraphBold'>Create Memory for {props.title}</h4>
        </div>
        <div className='lsModalBody'>
          <form
            className="formFields col-12 overflow-hidden"
            onSubmit={handleSubmit}
          >
            <div className="row g-3 justify-content-center">
              <div className="col-12 mb-3 mb-lg-4">
                <label labelfor="title" className="form-label">
                  Title
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  placeholder="Title"
                  className="form-control"
                  value={title}
                  onChange={handleChangeField(setTitle)}
                />
              </div>
              <div className="col-12 mb-3 mb-lg-4">
                <label labelfor="description" className="form-label">
                  Description
                </label>
                <input
                  type="text"
                  id="description"
                  name="description"
                  autoComplete="off"
                  value={description}
                  onChange={handleChangeField(setDescription)}
                  placeholder="Description"
                  className="form-control"
                />
              </div>
              <div className="col-12 mb-3 mb-lg-4">
                <label labelfor="description" className="form-label">
                  Memory Creation
                </label>
                <input
                  type="date"
                  id="memoryCreation"
                  name="memoryCreation"
                  autoComplete="off"
                  value={memoryCreation}
                  onChange={handleChangeField(setMemoryCreation)}
                  placeholder="Memory Creation"
                  className="form-control"
                />
              </div>
              <ImageUpload setDisplayImage={setDisplayImage} display_image={display_image} />
              {
                display_image !== null && display_image?.original &&
                <div className="col-12 mb-3 mb-md-4 profileImgUpload">
                  <div className="lsUploadedImg">
                    <img src={display_image?.original} alt="profile" />
                    {/* <span className="uploadedLsPicture">
                <XCircleFill />
              </span> */}
                  </div>
                </div>
              }
              <div className="col-12 mb-3 mb-lg-4">
                <label labelfor="human" className="form-label">
                  All {props.title}
                </label>
                <select
                  name="human"
                  id="human"
                  className="form-control"
                  onChange={(e) => {
                    const selectedIndex = e.target.selectedIndex;
                    if (selectedIndex !== 0) {
                      const selectedData = props.data[selectedIndex - 1];
                      props.handleClick(selectedData);
                    } else {
                      props.setSelectedData(null);
                    }
                  }}
                >
                  <option>{props.title}</option>
                  {props.data != null ? (
                    props.data.map((item, i) => (
                      <option
                        key={i}
                        id={item.human_id}
                        value={item.name}
                      >
                        {item.name} | {item.dob} | {item.dod}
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
              <div className="col-12">
                <button
                  className={`btnBase btnPrimary w-100 loginSubmitBtn mb-3 mb-lg-4 ${!title ||
                    !description || !memoryCreation
                    ? "btnDisabled"
                    : ""
                    }`}
                >
                  Create Memory
                </button>
              </div>
            </div>
          </form>
        </div>
        {/* <div className='lsModalFooter'>
        </div> */}
      </div>
    </div>
  )
}

export default CreateMemoryModal;
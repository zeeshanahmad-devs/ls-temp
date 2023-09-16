import React, { useState } from 'react';
import { XCircleFill } from 'react-bootstrap-icons';
import ImageUpload from '../../../Components/UI/ImageUpload';
import {  updateMemoryApi } from '../../../api';
import Cookies from 'js-cookie';

const UpdateMemoryModal = props => {
    const token = Cookies.get("Token");
    const [image, setImage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const body = {
            // "memory_id":props?.updatedData?.memory_id,
            "type": props.title === 'Human' ? 'human' : 'pets',
            "lifestone_id": props.title === 'Human' ? props.updatedData?.humans?.human_id : props.updatedData?.pets?.pet_id,
            "title": props.updatedData?.heading,
            "description": props.updatedData?.bio
        }
        updateMemoryApi(props?.updatedData?.memory_id,body, token)
    };
    const handleChange = (id,value)=>{
        props.setUpdatedData({
            ...props.updatedData,
            [id]:value
        })
    }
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
                                    value={props?.updatedData?.heading}
                                    onChange={(e)=>handleChange('heading',e.target.value)}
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
                                    value={props?.updatedData?.bio}
                                    onChange={(e)=>handleChange('bio',e.target.value)}
                                    placeholder="Description"
                                    className="form-control"
                                />
                            </div>
                            <div className="col-12 mb-3 mb-lg-4">
                                <label labelfor="human" className="form-label">
                                    All {props.title}
                                </label>
                                <select
                                    name="human"
                                    id="human"
                                    className="form-control"
                                    // onChange={(e) => {
                                    //     const selectedIndex = e.target.selectedIndex;
                                    //     if (selectedIndex !== 0) {
                                    //         const selectedData = props.data[selectedIndex - 1];
                                    //         // props.handleClick(selectedData);
                                    //     } else {
                                    //         props.setSelectedData(null);
                                    //     }
                                    // }}
                                >
                                    { props.title === 'Human' ? 
                                    (props?.updatedData?.humans &&
                                    <option
                                        id={props?.updatedData?.humans?.human_id}
                                        value={props?.updatedData?.humans?.name}
                                    >
                                        {props?.updatedData?.humans?.name} | {props?.updatedData?.humans?.dob} | {props?.updatedData?.humans?.dod}
                                    </option> )  :
                                    (props?.updatedData?.pets &&
                                        <option
                                            id={props?.updatedData?.pets?.pet_id}
                                            value={props?.updatedData?.pets?.name}
                                        >
                                            {props?.updatedData?.pets?.name} | {props?.pets?.humans?.dob} | {props?.updatedData?.pets?.dod}
                                        </option> )   
                                }
                                </select>
                            </div>
                            <ImageUpload setImage={setImage} />
                            <div className="col-12">
                                <button
                                    className={`btnBase btnPrimary w-100 loginSubmitBtn mb-3 mb-lg-4`}
                                >
                                    Update Memory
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

export default UpdateMemoryModal;
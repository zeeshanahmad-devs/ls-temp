import React, { useState, useEffect } from 'react';
import { XCircleFill } from 'react-bootstrap-icons';
import ImageUpload from '../../../Components/UI/ImageUpload';
import { updateMemoryApi } from '../../../api';
import Cookies from 'js-cookie';
import moment from 'moment/moment';
import { toast } from 'react-toastify';

const UpdateMemoryModal = props => {
    const token = Cookies.get("Token");
    const [image, setImage] = useState(null);
    const [display_image, setDisplayImage] = useState([]);
    const [imagesUrl, setImageUrl] = useState([]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { updatedData, title } = props;
        const type = title === 'Human' ? 'human' : 'pets';
        const lifestone_id = title === 'Human' ? updatedData?.humans?.human_id : updatedData?.pets?.pet_id;
        const heading = updatedData?.heading;
        const bio = updatedData?.bio;
        const memoryImages = updatedData?.memoryImages;
        if (!title || !lifestone_id || !heading || !bio || !memoryImages) {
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


        const body = {
            // "memory_id":props?.updatedData?.memory_id,
            "type": type,
            "lifestone_id": lifestone_id,
            "title": heading,
            "description": bio,
            "display_image[]": memoryImages,
            // "memory_creation": updatedData?.created_at (if available)
        };
        updateMemoryApi(props?.updatedData?.memory_id, body, token)
    };
    const handleChange = (id, value) => {
        props.setUpdatedData({
            ...props.updatedData,
            [id]: value
        })
    }
    useEffect(() => {
        const originalImageUrls = Object.values(props.updatedData?.memoryImages).map((item) => item[60].image_url)
        setImageUrl(originalImageUrls);
    }, [props.updatedData?.memoryImages])
    return (
        <div className={`lsModal ${props.show ? 'showLsModal' : ''}`} onClick={props.modalHandler}>
            <div className='lsModalContent' onClick={e => e.stopPropagation()}>
                <div className='lsModalCloseBtn' onClick={props.modalHandler}>
                    <XCircleFill />
                </div>
                <div className='lsModalHeader'>
                    <h4 className='lsModalTitle paragraphBold'>Edit Memory for {props.title}</h4>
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
                                    onChange={(e) => handleChange('heading', e.target.value)}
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
                                    onChange={(e) => handleChange('bio', e.target.value)}
                                    placeholder="Description"
                                    className="form-control"
                                />
                            </div>
                            <div className="col-12 mb-3 mb-lg-4">
                                <label htmlFor="description" className="form-label">
                                    Memory Creation
                                </label>
                                <input
                                    type="date"
                                    id="memoryCreation"
                                    name="memoryCreation"
                                    autoComplete="off"
                                    value={props?.updatedData?.created_at ? moment(props?.updatedData?.created_at).format('YYYY-MM-DD') : ''}
                                    placeholder="Memory Creation"
                                    className="form-control btnDisabled"
                                />
                            </div>
                            <ImageUpload setDisplayImage={setDisplayImage} />
                            <div className="col-12 mb-3 mb-md-4 profileImgUpload">
                                {
                                    imagesUrl && imagesUrl.map((url, index) => {
                                        return <div className="lsUploadedImg"> <img src={url} key={index} alt='' /> </div>
                                    })
                                }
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
                                    {props.title === 'Human' ?
                                        (props?.updatedData?.humans &&
                                            <option
                                                id={props?.updatedData?.humans?.human_id}
                                                value={props?.updatedData?.humans?.name}
                                            >
                                                {props?.updatedData?.humans?.name} | {props?.updatedData?.humans?.dob} | {props?.updatedData?.humans?.dod}
                                            </option>) :
                                        (props?.updatedData?.pets &&
                                            <option
                                                id={props?.updatedData?.pets?.pet_id}
                                                value={props?.updatedData?.pets?.name}
                                            >
                                                {props?.updatedData?.pets?.name} | {props?.pets?.humans?.dob} | {props?.updatedData?.pets?.dod}
                                            </option>)
                                    }
                                </select>
                            </div>
                            {/* <ImageUpload setImage={setImage} /> */}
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
import React, { useEffect, useState } from 'react'
import NavBar from '../Layouts/Header/NavBar'
import { useParams } from 'react-router-dom';
import headerBg from "../Assets/img/sunsetAndTree.jpg";
import { fetchHumanDetailById, fetchMemoriesById, fetchPetDetailById } from '../api';
import Footer from '../Layouts/Footer/Footer'
import Cookies from 'js-cookie';
const DetailPage = () => {
    const { type, id } = useParams();
    const [searchData, setSearchData] = useState([]);
    const [memoryData, setMemoryData] = useState([])
    const token = Cookies.get("Token");


    useEffect(() => {
        if (type === 'human') {
            fetchHumanDetailById(setSearchData, id, token)
            fetchMemoriesById(setMemoryData, id, 'human', token)
        }
        else {
            fetchPetDetailById(setSearchData, id, token)
        }
    }, [])

    return (
        <div>

            <NavBar selectedNav="home" />
            <div class="container mt-5">
                <div class="row">
                    <div class="col-sm-2">
                        <img src={searchData?.humanImages ? searchData?.humanImages[0]?.original?.image_url : headerBg} alt="image" class="image" style={{ height: '200px', width: '150px', borderRadius: '10px' }} />
                    </div>
                    <div class="col-sm-8">

                        <h2 style={{ 'fontSize': '35px', 'font-weight': 'bold' }}>{searchData?.name}</h2>
                        <p>{searchData?.bio}</p>
                        <div className='row'>
                            <p className='col-4' style={{ 'fontSize': '17px', 'font-weight': 'bold' }}>Date of Birth</p>
                            <p className='col-4' style={{ 'fontSize': '17px', 'font-weight': 'bold' }}>Date of Death</p>
                        </div>
                        <div className='row'>
                            <p className='col-4'>{searchData?.dob}</p>
                            <p className='col-4'>{searchData?.dod}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div class="container mt-5">
                <div class="row">
                    <div class="col-sm-2">
                        <h2 style={{ 'fontSize': '35px', 'font-weight': 'bold' }}>Family Detail</h2>
                    </div>
                </div>
            </div>

            <div class="container mt-5">
                <div className='row'>
                    <div className='col-2' style={{ 'fontSize': '17px', 'font-weight': 'bold' }}>Name</div>
                    <div className='col-10' >{searchData?.name}</div>
                    <div className='col-2' style={{ 'fontSize': '17px', 'font-weight': 'bold' }}>Gender</div>
                    <div className='col-10' >{searchData?.gender}</div>
                    <div className='col-2' style={{ 'fontSize': '17px', 'font-weight': 'bold' }}>Country </div>
                    <div className='col-10' >{searchData?.country_location?.title}</div>
                    <div className='col-2' style={{ 'fontSize': '17px', 'font-weight': 'bold' }}>Name</div>
                    <div className='col-10' >{searchData?.name}</div>
                </div>
            </div>

            <div className='container mt-5' style={{ fontSize: '35px', fontWeight: 'bold' }}>
                {memoryData !== null && memoryData.memoryImages && memoryData.memoryImages.length > 0 && (
                    <h2 style={{ fontSize: '35px', fontWeight: 'bold' }}>Media</h2>
                )}
            </div>
            <div className='container mt-5'>
                {memoryData !== null && memoryData && memoryData.memoryImages && Array.isArray(memoryData.memoryImages) && (
                    memoryData.memoryImages.map((image, index) => (
                        <div key={index}>
                            <img src={image} alt={`image${index}`} width={100} height={100} />
                        </div>
                    ))
                )}
            </div>


            <Footer />
        </div >
    )
}

export default DetailPage
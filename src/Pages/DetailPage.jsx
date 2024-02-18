import React, { useEffect, useState } from 'react';
import NavBar from '../Layouts/Header/NavBar';
import { useParams } from 'react-router-dom';
import headerBg from '../Assets/img/sunsetAndTree.jpg';
import { fetchHumanDetailById, fetchMemoriesById, fetchPetDetailById } from '../api';
import Footer from '../Layouts/Footer/Footer';
import Cookies from 'js-cookie';
import Pagination from './Dashboard/Admin/Pagination';
const DetailPage = () => {
	const { type, id } = useParams();
	const [searchData, setSearchData] = useState([]);
	const [memoryData, setMemoryData] = useState([]);
	const token = Cookies.get('Token');

	useEffect(() => {
		if (type === 'human') {
			fetchHumanDetailById(setSearchData, id, token);
			fetchMemoriesById(setMemoryData, id, 'human', token);
		} else {
			fetchPetDetailById(setSearchData, id, token);
		}
	}, []);

	const familyData = [
		{
			key: 'Name',
			value: searchData?.name,
		},
		{
			key: 'Gender',
			value: searchData?.gender,
		},
		{
			key: 'Country',
			value: searchData?.country_location?.title,
		},
		{
			key: 'Name',
			value: searchData?.name,
		},
	];

	return (
		<div>
			<NavBar selectedNav='home' />
			<div class='container mt-5'>
				<div class='row'>
					<div class='col-sm-2'>
						<img
							src={searchData?.humanImages ? searchData?.humanImages[0]?.original?.image_url : headerBg}
							alt='userimage'
							className='image'
							style={{ height: '200px', width: '150px', borderRadius: '10px' }}
						/>
					</div>
					<div class='col-sm-8'>
						<h2 style={{ fontSize: '35px', fontWeight: 'bold' }}>{searchData?.name}</h2>
						<p>{searchData?.bio}</p>
						<div className='row'>
							<p className='col-4' style={{ fontSize: '17px', fontWeight: 'bold' }}>
								Date of Birth
							</p>
							<p className='col-4' style={{ fontSize: '17px', fontWeight: 'bold' }}>
								Date of Death
							</p>
						</div>
						<div className='row'>
							<p className='col-4'>{searchData?.dob}</p>
							<p className='col-4'>{searchData?.dod}</p>
						</div>
					</div>
				</div>
			</div>
			<div class='container mt-5'>
				<div class='row'>
					<div class='col-sm-2'>
						<h2 style={{ fontSize: '35px', fontWeight: 'bold' }}>Family Detail</h2>
					</div>
				</div>
			</div>

			<div class='container mt-5'>
				<div className='row'>
					{familyData.map((item, index) => (
						<React.Fragment key={index}>
							<div
								className='col-2 border border-1 border-end-0 p-4'
								style={{ fontSize: '17px', fontWeight: 'bold' }}>
								{item.key}
							</div>
							<div className='col-10 border border-1 border-start-0 p-4'>{item.value}</div>
						</React.Fragment>
					))}
				</div>
			</div>

			<div className='container mt-5' style={{ fontSize: '35px', fontWeight: 'bold' }}>
				{memoryData !== null && memoryData.memoryImages && memoryData.memoryImages.length > 0 && (
					<h2 style={{ fontSize: '35px', fontWeight: 'bold' }}>Media</h2>
				)}
			</div>
			<div className='container mt-5'>
				{memoryData !== null &&
					memoryData &&
					memoryData.memoryImages &&
					Array.isArray(memoryData.memoryImages) &&
					memoryData.memoryImages.map((image, index) => (
						<div key={index}>
							<img src={image} alt={`image${index}`} width={100} height={100} />
						</div>
					))}

				<div className='w-100 d-flex justify-content-between mb-5'>
					<h2 style={{ fontSize: '35px', fontWeight: 'bold' }}>Memories</h2>
					{/* <div className='detailPagination'>
						<Pagination pageCount={5} handlePageClick={() => console.log('')} />
					</div> */}
				</div>
				<div className='row gap-2'>
					{[1, 2, 3, 4, 5].map((item, index) => (
						<div className='col' key={index}>
							<div class='card border-0'>
								<img
									src={headerBg}
									class='card-img-top'
									alt={'memory name'}
									style={{ width: '231px', height: '336px', borderRadius: '20px' }}
								/>
								<div class='card-body'>
									<h5 class='card-title'>Daughter Birthday</h5>
									<p className='cardDate'>Date of Creation : 09/07/1990</p>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>

			<Footer />
		</div>
	);
};

export default DetailPage;

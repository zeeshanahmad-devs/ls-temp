import React, { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { useLocation, useNavigate } from 'react-router-dom';
// MUI Imports
import { LinearProgress } from '@mui/material';
// Components
import Footer from '../Layouts/Footer/Footer';
import NavBar from '../Layouts/Header/NavBar';
import heroImage from '../Assets/img/search2.png';
import SearchFilter from './Dashboard/DashboardComponents/SearchFilter';
// APIs
import { fetchHumans, search } from '../api';
// Assets
import noImage from '../Assets/img/noImage.jpg';

function SearchListing() {
	const navigateTo = useNavigate();
	const [humanData, setHumanData] = useState(null);
	const [isLoading, setIsloading] = useState(false);
	const [searchData, setSearchData] = useState([]);

	const location = useLocation();
	const searchParams = new URLSearchParams(location.search);

	let data = '';

	const name = searchParams.get('name');
	const type = searchParams.get('type');
	const dob = searchParams.get('dob');
	const dod = searchParams.get('dod');
	const countryRestPlace = searchParams.get('countryRestPlace');
	const restplace = searchParams.get('restplace');
	const token = Cookies.get('Token');

	if (name !== null || dob !== null || dod !== null || countryRestPlace !== null || restplace !== null) {
		data = name || dob || dod || countryRestPlace || restplace;
	} else {
		data = type;
	}

	useEffect(() => {
		setIsloading(true);
		setSearchData([]);
		fetchHumans(setHumanData, setIsloading, token);
		search(setSearchData, data, type, token, setIsloading);
	}, [name, type, dob, dod, countryRestPlace, restplace]);

	// -------------------- Page Content Flow --------------------
	let pageContent = null;

	if (isLoading && searchData.length === 0) {
		pageContent = <LinearProgress />;
	} else if (searchData.length > 0) {
		pageContent = (
			<div className='row gx-3 gy-md-0 gy-3'>
				{searchData.map((human, index) => {
					let imageUrl =
						human &&
						human?.images &&
						index !== undefined &&
						human.images[index] &&
						human.images[index][60] &&
						human?.images[index][60]?.image_url;
					return (
						<div className='col-md-3 ' key={human?.humain}>
							<div
								class='card searchItemCard'
								onClick={() =>
									navigateTo(`/detail/${type}/${type === 'human' ? human?.human_id : human?.pet_id}`)
								}>
								<img src={imageUrl || noImage} class='card-img-top' alt={human?.name} />
								<div class='card-body'>
									<h5 class='card-title'>{human?.name}</h5>
									<p className='cardFamilyName'>Family Name | Pets Name</p>
									<p class='card-text'>{human?.bio}</p>
									<p className='cardDate'>Date of Birth : {human?.dob ? human?.dob : 'N/A'}</p>
									<p className='cardDate'>Date of Death :{human?.dod ? human?.dod : 'N/A'}</p>
								</div>
							</div>
						</div>
					);
				})}
			</div>
		);
	} else if (!isLoading) {
		pageContent = (
			<h2 className='secondaryHeading fw-bold' style={{ textAlign: 'center' }}>
				<span className='primaryText'>No Data Found</span>
			</h2>
		);
	}

	return (
		<div>
			<div className=''>
				<NavBar selectedNav='home' />
			</div>
			<div
				style={{
					backgroundImage: `url(${heroImage})`,
					height: '50vh',
					backgroundPosition: 'center',
					display: 'flex',
					backgroundSize: 'cover',
					justifyContent: 'center',
					alignItems: 'center',
				}}>
				<div className='col-12 text-center'>
					<h1 className='primaryHeading headerImgTitle'>Memories</h1>
				</div>
			</div>
			<div>
				<div style={{ marginTop: '-90px' }}>
					<SearchFilter />
				</div>
			</div>

			<div className='customContainer mb-5'>{pageContent}</div>
			<Footer />
		</div>
	);
}

export default SearchListing;

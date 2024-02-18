// REACT
import React from 'react';
// COMPONENTS
import DomImages from '../../Components/UI/DomImages';
// SPLIDE SLIDER
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
// IMAGES
import Shaan from '../../Assets/img/shaan.png';
import Samed from '../../Assets/img/samed.png';
import Sohail from '../../Assets/img/sohail.png';
import Salman from '../../Assets/img/salman.png';

const teamData = [
	{
		imgUrl: Shaan,
		name: 'Shaan',
		designation: 'CEO',
		bio: 'He is experienced in multiple industries including hospitality, real estate, and business development and is now entirely dedicated to growing a new innovative app experience in which the world will benefit.',
	},
	{
		imgUrl: Salman,
		name: 'Salman',
		designation: 'Serial entrepreneur and Founder & CEO of cvvlogs',
		bio: 'Experienced professional in Hospitality and Real Estate development projects',
	},
	{
		imgUrl: Sohail,
		name: 'Sohail',
		designation: 'The Mobility and telematics entrepreneur',
		bio: `he is also the founder of two telematics companies and is the Pioneer of world's first Taxi Dispatch System and wireless Mobile Data Terminal. He has also issued a company IPO on the Toronto Stock Exchange`,
	},
	{
		imgUrl: Samed, // to be decided later
		name: 'Samed',
		designation: '',
		bio: ``,
	},
];

const OurTeam = () => {
	return (
		<div className='ourTeamContainer'>
			<section className='text-center'>
				<h1 className='primaryHeading'>Our Team</h1>
				<p className='paragraphNormal'>
					We are proud to say that our team at LifeStone is a diverse group of highly motivated individuals.
				</p>
			</section>
			<div className='teamSliderWrapper'>
				<Splide
					aria-label='our team'
					tag='section'
					options={{
						rewind: true,
						autoplay: true,
						type: 'loop',
						arrows: false,
						easing: 'linear',
						gap: '1rem',
					}}>
					{teamData.map((member, index) => (
						<SplideSlide key={index}>
							<div className='sliderSlideImg'>
								<DomImages imageUrl={member.imgUrl} imgAlt={member.name} />
							</div>
							<div className='sliderSlideText mt-3 mt-lg-4'>
								<h3 className='text-center fw-bold'>{member.name}</h3>
								<p className='paragraphNormal text-center'>
									{member.designation && <span>{member.designation}, </span>}
									{member.bio && member.bio}
								</p>
							</div>
						</SplideSlide>
					))}
				</Splide>
			</div>
		</div>
	);
};

export default OurTeam;

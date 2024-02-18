// REACT
import React from 'react';
// REACT ROUTER
import { Link } from 'react-router-dom';
// IMAGES
import brand from '../../Assets/img/brand.svg';
import appStore from '../../Assets/img/apple-logo-svgrepo-com.svg';
import googlePlay from '../../Assets/img/google-play-svgrepo-com.svg';
// ICONS
import { Telephone, Envelope, GeoAlt, Instagram, Facebook, Linkedin, Twitter, Youtube } from 'react-bootstrap-icons';

const Footer = () => {
	return (
		<footer className='customContainer overflow-hidden'>
			<div className='row g-3 justify-content-center justify-content-xl-between align-items-start mt-3 mt-md-4 mt-xl-5'>
				{/* Footer Note */}
				<div className='col-12 col-md-6 col-xl-auto'>
					<div className='mb-xl-4 mb-3 text-center text-xl-start'>
						<img alt='brand logo' src={brand} />
					</div>
					<div className='mb-xl-4 mb-3 footerText footerNote text-center text-xl-start mx-auto mx-xl-0'>
						<p>
							Capture and share your best memories with LifeStone. Just because they are gone doesn't mean
							they are forgotten
						</p>
					</div>
					{/* buttons */}
					<div className='storeBtn text-center text-xl-start'>
						<button className='btnBlack appStore mx-1 ms-sm-0 me-sm-1 me-lg-2 mb-2 mb-sm-0'>
							<div className='row g-0 justify-content-center align-items-center'>
								<img alt='app store logo' src={appStore} className='col-6' />
								<div className='col-6'>
									<div className='row g-0 justify-content-start align-items-center'>
										<p className='paragraphBold col-12 mb-0'>LifeStone</p>
										<p className='col-12 mb-0 paragraphNormal'>App Store</p>
									</div>
								</div>
							</div>
						</button>
						<button className='btnBlack appStore mx-1 me-sm-0 ms-sm-1 ms-lg-2 mt-2 mt-sm-0'>
							<div className='row g-0 justify-content-center align-items-center'>
								<img alt='app store logo' src={googlePlay} className='col-6' />
								<div className='col-6'>
									<div className='row g-0 justify-content-start align-items-center'>
										<p className='paragraphBold col-12 mb-0'>LifeStone</p>
										<p className='col-12 mb-0 paragraphNormal'>Google Play</p>
									</div>
								</div>
							</div>
						</button>
					</div>
				</div>
				{/* About Company */}
				<div className='col-12 col-md-6 col-xl-auto aboutCompany text-center text-xl-start mt-5 mt-md-3'>
					<h5 className='paragraphBold'>Company</h5>
					<ul>
						<li>
							<Link to='/about-us'>About Us</Link>
						</li>
						<li>
							<Link to='/'>Gallery</Link>
						</li>
						<li>
							<Link to='/'>Shop</Link>
						</li>
						<li>
							<Link to='/contact-us'>Contact Us</Link>
						</li>
					</ul>
				</div>
				{/* Discover */}
				<div className='col-12 col-md-6 col-xl-auto aboutCompany text-center text-xl-start mt-5 mt-md-3'>
					<h5 className='paragraphBold'>Discover</h5>
					<ul>
						<li>
							<Link to='/blogs'>Our Blog</Link>
						</li>
						<li>
							<Link to='/register'>Sign Up</Link>
						</li>
						<li>
							<Link to='/login'>Sign In</Link>
						</li>
					</ul>
				</div>
				{/* Contact Us */}
				<div className='col-12 col-md-6 col-xl-3 aboutCompany text-center text-xl-start mt-5 mt-md-3'>
					<h5 className='paragraphBold'>Contact Us</h5>
					<ul>
						<li style={{ fontSize: '22px', display: 'flex', gap: '15px' }}>
							<span>
								<Telephone />
							</span>
							<Link to='tel:+1-510-200-6645'>+1-510-200-6645</Link>
						</li>
						<li style={{ fontSize: '22px', display: 'flex', gap: '15px' }}>
							<span>
								<Envelope />
							</span>
							<Link to='mailto: lifestonecorp@gmail.com'>lifestonecorp@gmail.com</Link>
						</li>
						<li style={{ fontSize: '22px', display: 'flex', gap: '15px' }}>
							<span>
								<GeoAlt />
							</span>
							<Link to='https://maps.app.goo.gl/5fzBpdn8XT9uKDYz9?g_st=ic' target='_blank'>
								128 Sunset Blvd #1531, New Castle, DE, 19720 USA
							</Link>
						</li>
					</ul>
					<ul className='row row-cols-md-5 g-2 justify-content-center justify-content-xl-start mx-auto mx-xl-0 w-75'>
						<li className='col'>
							<a
								href='https://www.facebook.com/profile.php?id=61553962292732'
								target='_blank'
								rel='noreferrer'
								className='footerSocialMedia'>
								<Facebook />
							</a>
						</li>
						<li className='col'>
							<a
								href='https://www.instagram.com/lifestonelegacy/'
								target='_blank'
								rel='noreferrer'
								className='footerSocialMedia'>
								<Instagram />
							</a>
						</li>
						<li className='col'>
							<a
								href='https://www.linkedin.com/'
								target='_blank'
								rel='noreferrer'
								className='footerSocialMedia'>
								<Linkedin />
							</a>
						</li>
						<li className='col'>
							<a
								href='https://www.twitter.com/'
								target='_blank'
								rel='noreferrer'
								className='footerSocialMedia'>
								<Twitter />
							</a>
						</li>
						<li className='col'>
							<a
								href='https://www.youtube.com/channel/UCnL5i-VM7Jn18DoOdcXflVg'
								target='_blank'
								rel='noreferrer'
								className='footerSocialMedia'>
								<Youtube />
							</a>
						</li>
					</ul>
				</div>
			</div>
			<hr />
			<div className='row g-0 align-items-center justify-content-center'>
				<div className='col-auto'>
					<p>&copy; 2023 LifeStone. All Rights Reserved</p>
				</div>
			</div>
		</footer>
	);
};

export default Footer;

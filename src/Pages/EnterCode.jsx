import React, { useEffect, useState } from 'react';
import NavBar from '../Layouts/Header/NavBar';
import logo from '../Assets/img/brand.svg';
import { useNavigate } from 'react-router-dom';
import SignInUpFooter from '../Layouts/Footer/SignInUpFooter';
import { handleOtp } from '../api';
import Cookies from 'js-cookie';
import { CustomLoadingButton } from '../Components/shared/CustomButtons';

const EnterCode = () => {
	const token = Cookies.get('Token');
	const navigate = useNavigate();
	const [otp, setOtp] = useState(null);
	const [email, setEmail] = useState();
	const [err, setErr] = useState(null);
	const [isLoading, setLoading] = useState(false);
	useEffect(() => {
		setEmail(sessionStorage.getItem('email'));
	}, [email]);

	const handleClickLogin = async (e) => {
		if (!otp) {
			return setErr('Please enter OTP');
		}
		const body = {
			email,
			otp,
		};

		handleOtp(body, token, navigate, setErr, setLoading);
	};

	// Jsx
	return (
		<div className='formsTopWrapper' style={{ height: '135vh' }}>
			{/* Navbar */}
			<div>
				<NavBar />
			</div>
			{/* Header */}
			<div className='registerLoginWrapper'>
				<div className='registerLoginOverlay'></div>
				<div className='registerLoginBgImg'></div>
				<div className='formWrapper'>
					<div className='formContainer border'>
						<div className=' row g-0 justify-content-center'>
							<section className='formHeader col-12'>
								<img src={logo} alt='brand logo' />
								<h1 className='fromHeading'>Enter Code</h1>
								<p>OTP verification</p>
							</section>
							<form className='formFields col-12 customMarginBottom'>
								<div className='row g-0 justify-content-center'>
									<div className='col-12'>
										<label labelfor='recoveryCode' className='form-label'>
											Code
										</label>
										<input
											type='number'
											id='recoveryCode'
											placeholder='Enter Code'
											className='form-control'
											value={otp}
											onChange={(e) => setOtp(e.target.value)}
										/>
										{err !== null && (
											<span
												style={{
													color: 'red',
													textAlign: 'center',
													fontWeight: 'bold',
													marginBottom: '10px',
												}}>
												{err}
											</span>
										)}
										<p className='paragraphNormal'>
											An One-Time Password (OTP) code has been dispatched to your Gmail address.{' '}
										</p>
									</div>
								</div>
							</form>
							<div className='col-12'>
								<CustomLoadingButton
									loading={isLoading}
									disabled={isLoading}
									color='secondary'
									variant='contained'
									fullWidth
									disableRipple
									onClick={handleClickLogin}>
									Submit
								</CustomLoadingButton>
							</div>
						</div>
					</div>
				</div>
			</div>
			{/* Footer */}
			<div className='signInUpFooterWrapper'>
				<SignInUpFooter />
			</div>
		</div>
	);
};

export default EnterCode;

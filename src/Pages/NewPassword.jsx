import React, { useEffect, useState } from 'react';
import NavBar from '../Layouts/Header/NavBar';
import logo from '../Assets/img/brand.svg';
import { useNavigate } from 'react-router-dom';
import SignInUpFooter from '../Layouts/Footer/SignInUpFooter';
import Cookies from 'js-cookie';
import { handleUpdatePasswordApi } from '../api';
import { AiFillEyeInvisible } from 'react-icons/ai';
import { AiFillEye } from 'react-icons/ai';

const NewPassword = () => {
	// States
	const navigate = useNavigate();
	const token = Cookies.get('Token');
	const [otp, setOtp] = useState(null);
	const [email, setEmail] = useState(null);
	const [password, setPassword] = useState(null);
	const [err, setErr] = useState(null);
	let [showPassword, setShowPassword] = useState(false);
	let [passwordFocus, setPasswordFocus] = useState(false);

	useEffect(() => {
		setEmail(sessionStorage.getItem('email'));
	}, [email]);
	// Handlers
	// const handleClickLogin = () => navigate('/login');
	const handleClickLogin = async (e) => {
		if (!otp || !password) {
			return setErr('Please fill the fields');
		}
		const body = {
			email,
			otp,
			password,
		};

		handleUpdatePasswordApi(body, token, navigate, setErr);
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
							<section className='formHeader col-12'>
								<img src={logo} alt='brand logo' />
								<h1 className='fromHeading'>New Password</h1>
								<p>Enter your new password</p>
							</section>
							<form className='formFields col-12 customMarginBottom'>
								<div className='row g-0 justify-content-center'>
									<div className='col-12 mb-3 mb-lg-4'>
										<label labelfor='recoveryCode' className='form-label'>
											An One-Time Password (OTP) code has been dispatched to your Gmail address.
											Write here:
										</label>
										<input
											type='number'
											id='recoveryCode'
											placeholder='Enter Code'
											className='form-control'
											value={otp}
											onChange={(e) => setOtp(e.target.value)}
										/>
										{/* <p className='paragraphNormal'>An One-Time Password (OTP) code has been dispatched to your Gmail address.  </p> */}
									</div>
									<div className='col-12 mb-3 mb-lg-4'>
										<label labelfor='newPassword' className='form-label'>
											New Password
										</label>
										<div
											className='input-group'
											style={{
												boxShadow: passwordFocus && '2px 5px 4px -6px #777',
											}}>
											<input
												type={showPassword ? 'text' : 'password'}
												id='newPassword'
												placeholder='Password'
												className='form-control'
												value={password}
												onFocus={() => setPasswordFocus(true)}
												onBlur={() => setPasswordFocus(false)}
												onChange={(e) => setPassword(e.target.value)}
											/>
											<span
												role='button'
												className='input-group-text border-0'
												style={{ backgroundColor: 'white' }}
												onClick={() => setShowPassword(!showPassword)}>
												{showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
											</span>
										</div>
									</div>
								</div>
							</form>
							<div className='col-12'>
								<button
									className='btnBase btnPrimary w-100 loginSubmitBtn mb-3 mb-lg-4'
									onClick={handleClickLogin}>
									Save
								</button>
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

export default NewPassword;

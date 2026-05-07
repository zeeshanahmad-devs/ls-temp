import React, { useEffect, useState } from 'react';
import { XCircleFill } from 'react-bootstrap-icons';
import { addUserByAdminApi, fetchUsers } from '../../../api';
import Cookies from 'js-cookie';
import { AiFillEyeInvisible } from 'react-icons/ai';
import { AiFillEye } from 'react-icons/ai';
import { CustomLoadingButton } from '../../../Components/shared/CustomButtons';

function CreateUsers(props) {
	const { newUser, setNewUser } = props;
	const [isLoading, setLoading] = useState(false);
	const [getRelationships, setRelationships] = useState(null);
	const [err, setErr] = useState(false);
	const [passwordErr, setpasswordErr] = useState(false);

	let [showPassword, setShowPassword] = useState(false);
	let [showConfirmPassword, setShowConfirmPassword] = useState(false);

	const [errors, setErrors] = useState(null);
	const token = Cookies.get('Token');

	useEffect(() => {
		fetchUsers(setRelationships, setLoading, token);
	}, []);
	const handleChange = (e) => {
		const retypePassword = e.target.value;
		setNewUser({ ...newUser, retypePassword });
		if (newUser.password === retypePassword) {
			setErr(false);
		} else {
			setErr(true);
		}
	};
	const handlePassChange = (e) => {
		const newPassword = e.target.value;
		setNewUser({ ...newUser, password: newPassword });

		if (newPassword.length < 6) {
			setpasswordErr(true);
		} else {
			setpasswordErr(false);
		}
	};
	const isFormEmpty =
		!newUser.firstName ||
		!newUser.lastName ||
		!newUser.email ||
		!newUser.password ||
		!newUser.retypePassword ||
		!newUser.role_id;
	const handleClick = (e) => {
		setLoading(true);
		e.preventDefault();
		addUserByAdminApi(newUser, setErrors, token, props.modalHandler, setLoading, props.fetchData);
	};
	return (
		<div>
			<div className={`lsModal ${props.show ? 'showLsModal' : ''}`} onClick={props.modalHandler}>
				<div className='lsModalContent' onClick={(e) => e.stopPropagation()}>
					<div className='lsModalCloseBtn' onClick={props.modalHandler}>
						<XCircleFill />
					</div>
					<div className='lsModalBody'>
						<div className='createLsWrapper' style={{ marginTop: '40px' }}>
							<div className='row g-3 justify-content-center align-items-center'>
								<form
									className='w-100 normalText'
									onSubmit={(e) => {
										handleClick(e);
									}}>
									<h4>Create User</h4>
									<div className='col-12 mb-3 mb-md-4'>
										<label htmlFor='fName' className='mb-1 paragraphStandard'>
											First Name
										</label>
										<input
											id='fName'
											type='text'
											className='form-control w-100 paragraphStandard'
											name='fName'
											placeholder='First Name'
											value={newUser?.firstName || ''}
											onChange={(e) => setNewUser({ ...newUser, firstName: e.target.value })}
										/>
									</div>
									<div className='col-12 mb-3 mb-md-4'>
										<label htmlFor='lName' className='mb-1 paragraphStandard'>
											Last Name
										</label>
										<input
											id='lName'
											type='text'
											className='form-control w-100 paragraphStandard'
											name='lName'
											placeholder='Last Name'
											value={newUser?.lastName || ''}
											onChange={(e) => setNewUser({ ...newUser, lastName: e.target.value })}
										/>
									</div>
									<div className='col-12 mb-3 mb-md-4'>
										<label htmlFor='email' className='mb-1 paragraphStandard'>
											Email
										</label>
										<input
											id='email'
											type='email'
											className='form-control w-100 paragraphStandard'
											name='email'
											placeholder='Email'
											value={newUser?.email || ''}
											onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
										/>
									</div>
									<div className='col-12 mb-3 mb-md-4'>
										{/* <label htmlFor="lsRestingPlace" className="mb-1 paragraphStandard">Locate resting place</label> */}
										{/* <input id='lsRestingPlace' type='text' className="form-control w-100 paragraphStandard" name='lsRestingPlace' placeholder='https://www.google.com/maps/dir//408' /> */}
										<label htmlFor='role' className='mb-1 paragraphStandard'>
											Role:
										</label>
										<select
											name='role'
											id='role'
											className='form-control findLocatoin'
											onChange={(e) =>
												setNewUser({
													...newUser,
													role_id: Number(e.target.options[e.target.selectedIndex].id),
												})
											}>
											<option value=''>Select</option>
											{getRelationships != null ? (
												getRelationships.map((data, i) => (
													<option key={i} id={data.id} value={data.name}>
														{data.name}
													</option>
												))
											) : (
												<>
													<option id='' value=''>
														No Data Found
													</option>
												</>
											)}
										</select>
									</div>
									<div className='col-12 mb-3 mb-md-4'>
										<label htmlFor='password' className='mb-1 paragraphStandard'>
											Password
										</label>
										<div className='input-group'>
											<input
												id='password'
												type={showPassword ? 'text' : 'password'}
												className='form-control paragraphStandard'
												name='password'
												placeholder='Password'
												value={newUser?.password || ''}
												onChange={(e) => handlePassChange(e)}
											/>
											<span
												role='button'
												className='input-group-text border-0'
												style={{ backgroundColor: '#fafafa' }}
												onClick={() => setShowPassword(!showPassword)}>
												{showPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
											</span>
										</div>
									</div>
									{passwordErr && (
										<div className='col-12 my-3' style={{ color: 'red' }}>
											Password should be atleast 6 characters
										</div>
									)}
									<div className='col-12 mb-3 mb-md-4'>
										<label htmlFor='confirmPassword' className='mb-1 paragraphStandard'>
											Confirm Password
										</label>
										<div className='input-group'>
											<input
												id='confirmPassword'
												type={showConfirmPassword ? 'text' : 'password'}
												className='form-control paragraphStandard'
												name='confirmPassword'
												placeholder='Confirm Password'
												value={newUser?.retypePassword || ''}
												onChange={(e) => {
													handleChange(e);
												}}
											/>
											<span
												role='button'
												className='input-group-text border-0'
												style={{ backgroundColor: '#fafafa' }}
												onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
												{showConfirmPassword ? <AiFillEyeInvisible /> : <AiFillEye />}
											</span>
										</div>
									</div>
									{err && (
										<div className='col-12 my-3' style={{ color: 'red' }}>
											Password should be same
										</div>
									)}
									{errors && (
										<div className='col-12 my-3' style={{ color: 'red' }}>
											{errors}
										</div>
									)}
									<div className='col-12'>
										<CustomLoadingButton
											loading={isLoading}
											disabled={err || isFormEmpty}
											color='secondary'
											variant='contained'
											fullWidth
											disableRipple
											type='submit'>
											Create User
										</CustomLoadingButton>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default CreateUsers;

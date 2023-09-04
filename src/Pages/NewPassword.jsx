import React, { useEffect, useState } from 'react';
import NavBar from '../Layouts/Header/NavBar';
import logo from "../Assets/img/brand.svg";
import { useNavigate } from 'react-router-dom';
import SignInUpFooter from '../Layouts/Footer/SignInUpFooter';
import Cookies from 'js-cookie';
import { handleUpdatePasswordApi } from '../api';

const NewPassword = () => {
  // States
  const navigate = useNavigate();
  const token = Cookies.get("Token");
  const [otp, setOtp] = useState(null);
  const [email, setEmail] = useState(null);
  const [password,setPassword] = useState(null);
  const [err,setErr]=useState(null);
  useEffect(()=>{
    setEmail(sessionStorage.getItem('email'));
  },[email]);
  // Handlers
  // const handleClickLogin = () => navigate('/login');
  const handleClickLogin = async (e) => {
    if(!otp || !password){
      return setErr('Please fill the fields')
    }
    const body = {
      email,
      otp,
      password
    };

    handleUpdatePasswordApi(body,token,navigate,setErr);
  };

  // Jsx
  return (
    <div className='formsTopWrapper' style={{ height: "135vh" }}>
      {/* Navbar */}
      <div>
        <NavBar />
      </div>
      {/* Header */}
      <div className='registerLoginWrapper'>
        <div className='registerLoginOverlay'></div>
        <div className='registerLoginBgImg'>
        </div>
        <div className='formWrapper'>
          <div className='formContainer border'>
            <div className=' row g-0 justify-content-center'>
            {err !==null && <span style={{color:'red', textAlign:'center',fontWeight:'bold', marginBottom:'10px'}}>{err}</span>}
              <section className='formHeader col-12'>
                <img src={logo} alt='brand logo' />
                <h1 className='fromHeading'>New Password</h1>
                <p>Enter your new password</p>
              </section>
              <form className='formFields col-12 customMarginBottom'>
                <div className='row g-0 justify-content-center'>
                <div className='col-12 mb-3 mb-lg-4'>
                    <label labelfor="recoveryCode" className='form-label'>An One-Time Password (OTP) code has been dispatched to your Gmail address. Write here:</label>
                    <input type='number' id='recoveryCode' placeholder='Enter Code' className='form-control' value={otp} onChange={(e)=>setOtp(e.target.value)} />
                    {/* <p className='paragraphNormal'>An One-Time Password (OTP) code has been dispatched to your Gmail address.  </p> */}
                  </div>
                  <div className='col-12 mb-3 mb-lg-4'>
                    <label labelfor="newPassword" className='form-label'>New Password</label>
                    <input type='password' id='newPassword' placeholder='Password' className='form-control' value={password} onChange={(e)=>setPassword(e.target.value)}/>
                  </div>
                </div>
              </form>
              <div className='col-12'>
                <button className='btnBase btnPrimary w-100 loginSubmitBtn mb-3 mb-lg-4' onClick={handleClickLogin}>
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
  )
}

export default NewPassword
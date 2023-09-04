import React, { useState } from 'react';
import NavBar from '../Layouts/Header/NavBar';
import logo from "../Assets/img/brand.svg";
import { useNavigate } from 'react-router-dom';
import SignInUpFooter from '../Layouts/Footer/SignInUpFooter';
import { handlePasswordRecoveryApi } from '../api';
import Cookies from 'js-cookie';

const PasswordRecovery = () => {
  // States
  const navigate = useNavigate();
  const token = Cookies.get("Token");
  const [email,setEmail] = useState(null);
  const [err,setErr]=useState(null);

  // Handlers
  // const handleClickLogin = () => navigate('/enter-code')
  const handleClickLogin = async (e) => {
    if(!email){
      return setErr('Please enter email')
    }
    sessionStorage.setItem('email',email);
    const body = {
      email,
    };

    handlePasswordRecoveryApi(body,token,navigate,setErr);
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
                <h1 className='fromHeading'>Password recovery</h1>
                <p>Submit your email to get code</p>
              </section>
              <form className='formFields col-12 customMarginBottom'>
                <div className='row g-0 justify-content-center'>
                  <div className='col-12'>
                    <label labelfor="loginEmail" className='form-label'>Email</label>
                    <input type='email' id='loginEmail' placeholder='Email' className='form-control' value={email} onChange={(e)=>setEmail(e.target.value)}/>
                    <p className='paragraphNormal'>After submitting your email , please check your Email Id to get verification verifications code.</p>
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

export default PasswordRecovery
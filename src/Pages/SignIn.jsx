import React, { useEffect, useState } from 'react';
// IMAGES
import logo from "../Assets/img/brand.svg";
import { Link, useNavigate, useLocation } from 'react-router-dom';
import google from "../Assets/img/google.svg";
import facebook from "../Assets/img/facebook.svg";
// COMPONENTS
import NavBar from '../Layouts/Header/NavBar';
import SignInUpFooter from '../Layouts/Footer/SignInUpFooter';
import Cookies from 'js-cookie';
// ICONS
import { AiFillInfoCircle } from "react-icons/ai";
import axios from 'axios';


const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
const PWD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%]).{8,24}$/;



const SignIn = () => {
  // States
  const [email, setEmail] = useState('');
  const [validEmail, setValiedEmail] = useState(false);
  const [emailFocus, setEmailFocus] = useState(false);
  const [password, setPassword] = useState('');
  const [validPwd, setValiedPwd] = useState(false);
  const [pwdFocus, setPwdFocus] = useState(false);

  const BASE_URL = "http://54.194.147.121:4040/api";

  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  // Handlers
  const handleSignInSubmit = async (e) => {

    e.preventDefault();
    if (email && password) {

      console.log(password.length)

      const credentials =
      {
        email,
        password
      }


      console.log(credentials)

      axios
        .post("http://54.194.147.121:4040/api/login", credentials)
        .then(response => console.log(response))

      // const signInOptions = {
      //   method: 'POST',
      //   headers: {
      //     'Content-type': 'application/json'
      //   },
      //   body: JSON.stringify(credentials)
      // }
      // const signInData = await fetch(BASE_URL, signInOptions);
      // console.log(signInData);
      Cookies.set("Email", email, {});
      // window.location.reload(false);
    }
    navigate('/lifestones');



    // const v1 = EMAIL_REGEX.test(email);

    // if (v1 && email === "user@user.com") {
    // Cookies.set("role", "user", {});
    // window.location.reload();
    //   navigate('/lifestones');
    // } else Cookies.remove("role");




  };


  // useEffect
  useEffect(() => {
    const result = EMAIL_REGEX.test(email);
    // console.log(email, " is email");
    setValiedEmail(result);
  }, [email]);

  // useEffect(() => {
  //   const result = PWD_REGEX.test(password);
  //   console.log(password, " is valid");
  //   setValiedPwd(result);
  // }, [password]);


  // JSx
  return (
    <div className='formsTopWrapper' style={{ height: "145vh" }}>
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
              <section className='formHeader col-12'>
                <img src={logo} alt='brand logo' />
                <h1 className='fromHeading'>Sign in to your dashboard</h1>
                <p>Enter your email address and password to continue</p>
              </section>
              <form className='formFields col-12' onSubmit={handleSignInSubmit} >
                <div className='row g-0 justify-content-center'>
                  <div className='col-12 mb-3 mb-lg-4 position-relative'>
                    <label
                      htmlFor="loginEmail"
                      className='form-label'
                    >
                      Email
                    </label>
                    <input
                      type='email'
                      id='loginEmail'
                      name='email'
                      placeholder='Email'
                      className='form-control'
                      onChange={e => setEmail(e.target.value)}
                      onFocus={() => setEmailFocus(true)}
                      onBlur={() => setEmailFocus(false)}
                      value={email}
                      autoComplete="off"
                      required
                      aria-invalid={validEmail ? "false" : "true"}
                      aria-describedby='uemail'
                    />

                    <p id="uidnote" className={emailFocus && email.length && !validEmail ? "instructions" : "offscreen"}>
                      <AiFillInfoCircle />
                      Enter a valid email address
                    </p>

                  </div>
                  <div className='col-12 mb-3 mb-lg-4'>
                    <label
                      htmlFor="loginPassword"
                      className='form-label'
                    >
                      Password
                    </label>
                    <input
                      type='password'
                      id='loginPassword'
                      name="password"
                      placeholder='●●●●●●●●'
                      className='form-control'
                      onChange={e => setPassword(e.target.value)}
                      onFocus={() => setPwdFocus(true)}
                      onBlur={() => setPwdFocus(false)}
                      value={password}
                      required
                      autoComplete="off"
                      // aria-invalid={validPwd ? "false" : "true"}
                      aria-describedby="pwdnote"
                    />
                    {/* <p id="pwdnote" className={pwdFocus && password && !validPwd ? "instructions" : "offscreen"}>
                      <AiFillInfoCircle />
                      Wrong password. Try again or click Forgot password to reset it.
                    </p> */}
                  </div>
                  <div className='col-12 text-end mb-3'>
                    <Link to='/recover-password' className='forgotPassword'>Forgot Password?</Link>
                  </div>
                </div>
                {/* <div className='col-12'> */}
                <button className='btnBase btnPrimary w-100 loginSubmitBtn mb-3 mb-lg-4'>
                  Sign In
                </button>
                {/* </div> */}
              </form>
              <div className='col-12 formOr'>
                <p>
                  or
                </p>
              </div>
              <div className='ssoBtn col-12 overflow-hiddne'>
                <div className='row g-3 justify-content-between align-items-center'>
                  <div className='col-12 col-sm-6'>
                    <button className='btnBase'>
                      <img src={google} alt='google icon' />
                      Google
                    </button>
                  </div>
                  <div className='col-12 col-sm-6'>
                    <button className='btnBase'>
                      <img src={facebook} alt='facebook icon' />
                      Facebook
                    </button>
                  </div>
                </div>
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

export default SignIn
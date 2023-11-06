import React, { useEffect, useRef, useState } from "react";
// IMAGES
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import logo from "../Assets/img/brand.svg";
import facebook from "../Assets/img/facebook.svg";
import google from "../Assets/img/google.svg";
// COMPONENTS
import Cookies from "js-cookie";
import axios from "../Assets/Utils/api";
import useAuth from "../Hooks/useAuth";
import SignInUpFooter from "../Layouts/Footer/SignInUpFooter";
import NavBar from "../Layouts/Header/NavBar";
// ICONS
import { LiveHelp } from "@mui/icons-material";
import { AiFillInfoCircle } from "react-icons/ai";

const END_POINT = "api/login";
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z.-]+\.[a-zA-Z]{2,}$/;
const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
// /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

// COMPONENT FUNCTION
const SignIn = () => {
  // Refs
  const emailRef = useRef();
  const errRef = useRef();
  const passwordRef = useRef();

  // States
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [errMsg, setErrMsg] = useState("");

  let [validEmail, setValiedEmail] = useState(false);
  let [validPassword, setValidPassword] = useState(true)
  let [emailFocus, setEmailFocus] = useState(false);
  let [ passwordFocus , setPasswordFocus] = useState(false);
  let [dataRes, setDataRes] = useState(null);
  let [success, setSuccess] = useState(false);

  // Auth
  let { setAuth } = useAuth();

   const BASE_URL ="https://api-beta.yourlifestone.com/";

  const navigate = useNavigate();
  const location = useLocation();
  // console.log(location, "The Location");
  const from = location.state?.from?.pathname || "/";

  // Handlers
  const handleSignInSubmit = async (e) => {
    e.preventDefault();
    const credentials = {
      email,
      password,
    };
    console.log(JSON.stringify(credentials), "Checking credentials");
    try {
      const res = await axios.post(END_POINT, credentials, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      console.log(res?.data.success, "checking");
      setDataRes(res?.data.data);
      const accessToken = res?.data?.data?.token;
      const role = res?.data?.data?.role;
      const name = res?.data?.data?.name;
      const email = res?.data?.data?.email;
      const profileThumb = res?.data?.data?.image?.original;
      Cookies.set("Token", accessToken, {});
      Cookies.set("role", role, {});
      Cookies.set("name", name, {});
      Cookies.set("email", email, {});
      Cookies.set("profilePicture", profileThumb, {});
      setAuth({ email, password, role, accessToken, profileThumb });
      setEmail("");
      setPassword("");
      setSuccess(res?.data.success);
      navigate("/");
    } catch (err) {
      console.log("ERROR", err.message);
      if (!err.res) setErrMsg(err.response?.data?.errors);
      else if (err.res?.status === 400)
        setErrMsg("Missing Username or Password");
      else if (err.res?.status === 401) setErrMsg("Unauthorized");
      else setErrMsg("Login Failed");
      errRef.current.focus();
    }
  };

  // useEffect
  useEffect(() => {
    emailRef.current.focus();
  }, [success]);

  useEffect(() => {
    passwordRef.current.focus();
  }, [success]);

  useEffect(() => {
    setErrMsg("");
  }, [email, password]);

  useEffect(() => {
    const result = EMAIL_REGEX.test(email);
    setValiedEmail(result);
  }, [email]);


  const validatePassword = (password) => {
    // const regex = /^(?=.*[A-Za-z\d])(?=.*[\W_]).{8,}$/;
    return PASSWORD_REGEX.test(password);
  };

  const handlePasswordChange = (event) => {
    const inputPassword = event.target.value;
    setPassword(inputPassword);
    setValidPassword(validatePassword(inputPassword));
  };
  // JSx
  return (
    <div className="formsTopWrapper" style={{ height: "145vh" }}>
      {/* Navbar */}
      <div>
        <NavBar />
      </div>
      {/* Header */}
      <div className="registerLoginWrapper">
        <div className="registerLoginOverlay"></div>
        <div className="registerLoginBgImg"></div>
        <div className="formWrapper">
          <div className="formContainer border">
            <p
              ref={errRef}
              className={errMsg ? "errmsg" : "offscreen"}
              aria-live="assertive"
            >
              {errMsg}
            </p>
            <div className=" row g-0 justify-content-center">
              <section className="formHeader col-12">
                <img src={logo} alt="brand logo" />
                <h1 className="fromHeading">Sign in to your dashboard</h1>
                <p>Enter your email address and password to continue</p>
              </section>
              <form className="formFields col-12" onSubmit={handleSignInSubmit}>
                <div className="row g-0 justify-content-center">
                  <div className="col-12 mb-3 mb-lg-4 position-relative">
                    <label htmlFor="loginEmail" className="form-label">
                      Email
                    </label>
                    <input
                      ref={emailRef}
                      type="email"
                      id="loginEmail"
                      name="email"
                      placeholder="Email"
                      className="form-control"
                      onChange={(e) => setEmail(e.target.value)}
                      onFocus={() => setEmailFocus(true)}
                      onBlur={() => setEmailFocus(false)}
                      value={email}
                      autoComplete="off"
                      required
                      aria-invalid={validEmail ? "false" : "true"}
                      aria-describedby="uemail"
                    />

                    <p
                      id="uidnote"
                      className={
                        emailFocus && email.length && !validEmail
                          ? "instructions"
                          : "offscreen"
                      }
                    >
                      <AiFillInfoCircle />
                      Enter a valid email address
                    </p>
                  </div>
                  <div className="col-12 mb-3 mb-lg-4">
                    <label htmlFor="loginPassword" className="form-label">
                      Password
                    </label>
                    <input
                      ref={passwordRef}
                      type="password"
                      id="loginPassword"
                      name="password"
                      placeholder="●●●●●●●●"
                      className="form-control"
                      onChange={handlePasswordChange}
                      value={password}
                      onFocus={() => setPasswordFocus(true)}
                      onBlur={() => setPasswordFocus(false)}
                      required
                    />
                     <p
                      id="uidnote"
                      className={
                       passwordFocus && !validPassword && password.length > 0
                          ? "instructions"
                          : "offscreen"
                      }
                    >
                      <AiFillInfoCircle />
                      Password must contain at least 8 characters, one number
                      {/* , and one special character */}
                    </p>
                  </div>
                  <div className="col-12 text-end mb-3">
                    <Link to="/recover-password" className="forgotPassword">
                      Forgot Password?
                    </Link>
                  </div>
                </div>{" "}
                {/* Enter a valid email address */}
                {/* Sign in button */}
                <button
                  className={`${email && password ? "" : "btnDisabled"
                    } btnBase btnPrimary w-100 loginSubmitBtn mb-3 mb-lg-4`}
                >
                  Sign In
                </button>
              </form>
              <div className="col-12 formOr">
                <p>or</p>
              </div>
              <div className="ssoBtn col-12 overflow-hiddne">
                <div className="row g-3 justify-content-between align-items-center">
                  <div className="col-12 col-sm-6">
                    <button className="btnBase">
                      <img src={google} alt="google icon" />
                      Google
                    </button>
                  </div>
                  <div className="col-12 col-sm-6">
                    <button className="btnBase">
                      <img src={facebook} alt="facebook icon" />
                      Facebook
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div >
      {/* Footer */}
      <div div className="signInUpFooterWrapper" >
        <SignInUpFooter />
      </div>
    </div >
  );
};

export default SignIn;

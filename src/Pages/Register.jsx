import Cookies from "js-cookie";
import React, { useEffect, useRef, useState } from "react";
import { FaCheck, FaInfoCircle, FaTimes } from "react-icons/fa";
import axios from "../Assets/Utils/api";
import logo from "../Assets/img/brand.svg";
import facebook from "../Assets/img/facebook.svg";
import google from "../Assets/img/google.svg";
import SignInUpFooter from "../Layouts/Footer/SignInUpFooter";
import NavBar from "../Layouts/Header/NavBar";
import { useNavigate } from "react-router-dom";

// const EMAIL_REGEX =/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
// const PASSWORD_REGEX = /^[a-zA-Z0-9]+$/;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z.-]+\.[a-zA-Z]{2,}$/;
const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
const NAME_REGEX = /^[A-Za-z\s]+$/;
const END_POINT = "api/users/";

const Register = () => {
  // Refs
  const emailRef = useRef();
  const errRef = useRef();
  const successRef = useRef();

  // Cookies

  // States
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const [email, setEmail] = useState("");
  const [emailValid, setEmailValid] = useState(false);
  const [emailFocus, setEmailFocus] = useState(false);

  const [password, setPassword] = useState("");
  const [passwordValid, setPasswordValid] = useState(false);
  const [passwordFocus, setPasswordFocus] = useState(false);

  const [retypePassword, setRetypePassword] = useState("");
  const [confirmPasswordValid, setConfirmPasswordValid] = useState(false);
  const [confirmPasswordFocus, setConfirmPasswordFocus] = useState(false);

  const [errMsg, setErrMsg] = useState("");
  const [success, setSuccess] = useState(false);
  const [successMsg, setSuccessMsg] = useState("Success");

  const [validFname, setValidFname] = useState(false);
  const [validLname, setValidLname] = useState(false);
  const navigate = useNavigate();
  // Handlers
  const handleChangeField = (setState) => (e) => setState(e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v1 = EMAIL_REGEX.test(email);
    const v2 = PASSWORD_REGEX.test(password);

    if (!v1 || !v2) {
      setErrMsg("Invalid Entry");
      return;
    }
    const body = {
      firstName,
      lastName,
      email,
      password,
      retypePassword,
    };

    try {
      let response = await axios.post(END_POINT, body, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      sessionStorage.setItem('email', email)
      navigate('/enter-code');
    } catch (err) {
      console.log("Error", err);
    }

    setSuccess(true);
  };

  // Life Cycles
  useEffect(() => {
    emailRef.current.focus();
  }, []);

  useEffect(() => {
    setEmailValid(EMAIL_REGEX.test(email));
  }, [email]);

  useEffect(() => {
    setPasswordValid(PASSWORD_REGEX.test(password));
    setConfirmPasswordValid(password === retypePassword);
  }, [password, retypePassword]);

  useEffect(() => {
    setErrMsg("");
  }, [email, password, retypePassword]);

  useEffect(() => {
    setSuccess(false);
  }, [firstName, lastName, email, password, retypePassword]);

  useEffect(() => {
    setValidFname(NAME_REGEX.test(firstName));
  }, [firstName]);

  useEffect(() => {
    setValidLname(NAME_REGEX.test(lastName));
  }, [lastName]);

  // Jsx
  return (
    <div className="formsTopWrapper" style={{ height: "165vh" }}>
      {/* Navbar */}
      <div>
        <NavBar selectedNav="register" />
      </div>
      {/* Header */}
      <div className="registerLoginWrapper">
        <div className="registerLoginOverlay"></div>
        <div className="registerLoginBgImg"></div>
        <div className="formWrapper">
          <div className="formContainer border">
            <div className=" row g-0 justify-content-center">
              <section className="formHeader col-12">
                <img src={logo} alt="brand logo" />
                <h1 className="fromHeading">Let&apos;s get started</h1>
                <p>
                  Log in to your account so you can continue using our customer
                  experience.
                </p>
              </section>
              <form
                className="formFields col-12 overflow-hidden"
                onSubmit={handleSubmit}
              >
                <div className="row g-3 justify-content-center">
                  <div className="col-12 col-md-6 mb-3 mb-lg-4">
                    <label labelfor="firstName" className="form-label">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      placeholder="First Name"
                      className="form-control"
                      value={firstName}
                      onChange={handleChangeField(setFirstName)}
                    />
                    <p
                      id="fname"
                      className={
                        ( !validFname && firstName ) ? "instructions" : "offscreen"
                      }
                    >
                     First  Name should contain only alphabets and spaces
                    </p>
                  </div>
                  <div className="col-12 col-md-6 mb-3 mb-lg-4">
                    <label labelfor="lastName" className="form-label">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={lastName}
                      onChange={handleChangeField(setLastName)}
                      placeholder="Last Name"
                      className="form-control"
                    />
                    <p
                      id="fname"
                      className={
                        ( !validLname && lastName) ? "instructions" : "offscreen"
                      }
                    >
                     Last Name should contain only alphabets and spaces
                    </p>
                  </div>
                  <div className="col-12 mb-3 mb-lg-4">
                    <label labelfor="loginEmail" className="form-label">
                      Email
                      <span className={emailValid ? "isValid" : "isHidden"}>
                        <FaCheck />
                      </span>
                      <span
                        className={
                          emailValid || !email ? "isHidden" : "isNotValid"
                        }
                      >
                        <FaTimes />
                      </span>
                    </label>
                    <input
                      ref={emailRef}
                      type="email"
                      id="loginEmail"
                      name="email"
                      autoComplete="off"
                      aria-invalid={emailValid ? "false" : "true"}
                      aria-describedby="emailNote"
                      value={email}
                      onChange={handleChangeField(setEmail)}
                      onFocus={() => setEmailFocus(true)}
                      placeholder="Email"
                      className="form-control"
                    />
                    <p
                      id="emailNote"
                      className={
                        emailFocus && email && !emailValid
                          ? "instructions"
                          : "offscreen"
                      }
                    >
                      Email is not valid
                    </p>
                  </div>
                  <div className="col-12 mb-3 mb-lg-4">
                    <label labelfor="loginPassword" className="form-label">
                      Password
                      <span className={passwordValid ? "isValid" : "isHidden"}>
                        <FaCheck />
                      </span>
                      <span
                        className={
                          passwordValid || !password ? "isHidden" : "isNotValid"
                        }
                      >
                        <FaTimes />
                      </span>
                    </label>
                    <input
                      type="password"
                      id="loginPassword"
                      name="password"
                      value={password}
                      aria-invalid={passwordValid ? "false" : "true"}
                      aria-describedby="passNote"
                      onChange={handleChangeField(setPassword)}
                      onFocus={() => setPasswordFocus(true)}
                      placeholder="●●●●●●●●"
                      className="form-control"
                    />
                    <p
                      id="passNote"
                      className={
                        passwordFocus && !passwordValid && password
                          ? "instructions"
                          : "offscreen"
                      }
                    >
                      <FaInfoCircle />
                      8 to 24 characters.
                      <br />
                      Must include uppercase and lowercase letters, a number 
                      {/* and
                      a special character. */}
                      <br />
                      {/* Allowed special characters:{" "}
                      <span aria-label="exclamation mark">&#33;</span>{" "}
                      <span aria-label="at symbol">&#64;</span>{" "}
                      <span aria-label="hashtag">&#35;</span>{" "}
                      <span aria-label="dollar sign">&#36;</span>{" "}
                      <span aria-label="percent">&#37;</span> */}
                    </p>
                  </div>
                  <div className="col-12 mb-3 mb-lg-4">
                    <label labelfor="retypePassword" className="form-label">
                      Confirm Password
                      <span
                        className={
                          retypePassword && confirmPasswordValid
                            ? "isValid"
                            : "isHidden"
                        }
                      >
                        <FaCheck />
                      </span>
                      <span
                        className={
                          confirmPasswordValid || !password
                            ? "isHidden"
                            : "isNotValid"
                        }
                      >
                        <FaTimes />
                      </span>
                    </label>
                    <input
                      type="password"
                      id="retypePassword"
                      name="retypePassword"
                      value={retypePassword}
                      onChange={handleChangeField(setRetypePassword)}
                      onFocus={() => setConfirmPasswordFocus(true)}
                      aria-invalid={confirmPasswordValid ? "false" : "true"}
                      aria-describedby="confirmPassNote"
                      placeholder="●●●●●●●●"
                      className="form-control"
                    />
                    <p
                      id="confirmPassNote"
                      className={
                        !confirmPasswordValid &&
                          retypePassword &&
                          confirmPasswordFocus
                          ? "instructions"
                          : "offscreen"
                      }
                    >
                      <FaInfoCircle /> Passwords do not match.
                    </p>
                  </div>
                  {/* <div className="col-12 text-start mb-3">
                    <input
                      type="checkbox"
                      id="rememberMe"
                      placeholder="remember me"
                      className="form-check-input"
                    />
                    <label
                      labelfor="rememberMe"
                      className="form-check-label ms-2"
                    >
                      Remember Me
                    </label>
                  </div> */}
                  <div className="col-12">
                    <p
                      ref={errRef}
                      className={errMsg ? "errmsg" : "offscreen"}
                      aria-live="assertive"
                    >
                      {errMsg}
                    </p>
                    <p
                      ref={successRef}
                      className={success ? "okmsg" : "offscreen"}
                      aria-live="assertive"
                    >
                      {successMsg}
                    </p>
                  </div>
                  <div className="col-12">
                    <button
                      className={`btnBase btnPrimary w-100 loginSubmitBtn mb-3 mb-lg-4 ${!email ||
                        !password ||
                        !retypePassword ||
                        !firstName ||
                        !lastName
                        ? "btnDisabled"
                        : ""
                        }`}
                    >
                      Sign Up
                    </button>
                  </div>
                </div>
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
      </div>
      {/* Footer */}
      <div className="signInUpFooterWrapper">
        <SignInUpFooter />
      </div>
    </div>
  );
};

export default Register;

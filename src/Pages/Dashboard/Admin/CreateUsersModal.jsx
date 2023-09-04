import React, { useEffect, useRef, useState } from 'react';
import { XCircleFill } from 'react-bootstrap-icons';
import { FaCheck, FaInfoCircle, FaTimes } from 'react-icons/fa';
import axios from "../../../Assets/Utils/api";

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
const PWD_REGEX = /^[a-zA-Z0-9]+$/;
const END_POINT = "api/users/";
const CreateUsersModal = props => {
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
    const [role, setRole] = useState("");
  
    const [retypePassword, setRetypePassword] = useState("");
    const [confirmPasswordValid, setConfirmPasswordValid] = useState(false);
    const [confirmPasswordFocus, setConfirmPasswordFocus] = useState(false);
  
    const [errMsg, setErrMsg] = useState("");
    const [success, setSuccess] = useState(false);
    const [successMsg, setSuccessMsg] = useState("Success");
  
    // Handlers
    const handleChangeField = (setState) => (e) => setState(e.target.value);
  
    const handleSubmit = async (e) => {
      e.preventDefault();
      const v1 = EMAIL_REGEX.test(email);
      const v2 = PWD_REGEX.test(password);
  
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
        console.log(response);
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
      setPasswordValid(PWD_REGEX.test(password));
      setConfirmPasswordValid(password === retypePassword);
    }, [password, retypePassword]);
  
    useEffect(() => {
      setErrMsg("");
    }, [email, password, retypePassword]);
  
    useEffect(() => {
      setSuccess(false);
    }, [firstName, lastName, email, password, retypePassword]);
  return (
    <div className={`lsModal ${props.show ? 'showLsModal' : ''}`} onClick={props.modalHandler}>
      <div className='lsModalContent' onClick={e => e.stopPropagation()}>
        <div className='lsModalCloseBtn' onClick={props.modalHandler}>
          <XCircleFill />
        </div>
        <div className='lsModalHeader'>
             <h4 className='lsModalTitle paragraphBold'>Create a User</h4>
        </div>
        <div className='lsModalBody'>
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
                      ref={emailRef}
                      name="firstName"
                      placeholder="First Name"
                      className="form-control"
                      value={firstName}
                      onChange={handleChangeField(setFirstName)}
                    />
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
                  <label htmlFor="roles" className="mb-1 paragraphStandard">
                      Role
                    </label>
                    <select
                      className="lsFormGender"
                      name="role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                    >
                      <option>Roles</option>
                      <option value={'super_admin'}>Super Admin</option>
                      <option value={'admin'}>Admin</option>
                      <option value={'user'}>User</option>
                    </select>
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
                    //   placeholder="Password"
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
                      Must include uppercase and lowercase letters, a number and
                      a special character.
                      <br />
                      Allowed special characters:{" "}
                      <span aria-label="exclamation mark">&#33;</span>{" "}
                      <span aria-label="at symbol">&#64;</span>{" "}
                      <span aria-label="hashtag">&#35;</span>{" "}
                      <span aria-label="dollar sign">&#36;</span>{" "}
                      <span aria-label="percent">&#37;</span>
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
                    //   placeholder="Password"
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
                      className={`btnBase btnPrimary w-100 loginSubmitBtn mb-3 mb-lg-4 ${
                        !email ||
                        !password ||
                        !retypePassword ||
                        !firstName ||
                        !lastName
                          ? "btnDisabled"
                          : ""
                      }`}
                    >
                      Create User
                    </button>
                  </div>
                </div>
              </form>
        </div>
        {/* <div className='lsModalFooter'>
        </div> */}
      </div>
    </div>
  )
}

export default CreateUsersModal;
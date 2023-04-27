// REACT
import React from "react";
// REACT ROUTER
import { Route, Routes } from "react-router-dom";
// COMPONENTS
import HomeScreen from "./Pages/HomeScreen";
import ContactUs from "./Pages/ContactUs";
import About from "./Pages/About";
import CommingSoon from "./Pages/CommingSoon";
import Blogs from "./Pages/Blogs";
import SignIn from "./Pages/SignIn";
import Register from "./Pages/Register";
import PasswordRecovery from "./Pages/PasswordRecovery";
import EnterCode from "./Pages/EnterCode";
import NewPassword from "./Pages/NewPassword";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeScreen />} />
      <Route path="/contact-us" exact element={<ContactUs />} />
      <Route path="/about-us" exact element={<About />} />
      <Route path="/comming-soon" exact element={<CommingSoon />} />
      <Route path="/blogs" exact element={<Blogs />} />
      <Route path="/login" exact element={<SignIn />} />
      <Route path="/register" exact element={<Register />} />
      <Route path="/recover-password" exact element={<PasswordRecovery />} />
      <Route path="/enter-code" exact element={<EnterCode />} />
      <Route path="/enter-password" exact element={<NewPassword />} />
    </Routes>
  )
}

export default App;

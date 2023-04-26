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

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeScreen />} />
      <Route path="/contact-us" exact element={<ContactUs />} />
      <Route path="/about-us" exact element={<About />} />
      <Route path="/comming-soon" exact element={<CommingSoon />} />
      <Route path="/blogs" exact element={<Blogs />} />
      <Route path="/login" exact element={<SignIn />} />
    </Routes>
  )
}

export default App;

// REACT
import React from "react";
// REACT ROUTER
import { Route, Routes } from "react-router-dom";
// COMPONENTS
import HomeScreen from "./Pages/HomeScreen";
import ContactUs from "./Pages/ContactUs";
import About from "./Pages/About";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeScreen />} />
      <Route path="/contact-us" exact element={<ContactUs />} />
      <Route path="/about-us" exact element={<About />} />
    </Routes>
  )
}

export default App;

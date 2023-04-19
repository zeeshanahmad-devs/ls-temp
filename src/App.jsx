// REACT
import React from "react";
// REACT ROUTER
import { Route, Routes } from "react-router-dom";
// COMPONENTS
import HomeScreen from "./Pages/HomeScreen";
import ContactUs from "./Pages/ContactUs";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeScreen />} />
      <Route path="/contact-us" element={<ContactUs />} />
    </Routes>
  )
}

export default App;

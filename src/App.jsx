// import { useState } from 'react'
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Routes, Route, useNavigate } from 'react-router-dom'
import './App.css'

import Home from './Components/Home';
import Navbar from './Components/Navbar';
import Myntraweb from './Components/Myntraweb';
import Men from './Components/Men';
import Women from './Components/Women';
import Kids from './Components/Kids';
import Offers from './Components/Offers';
import Wishlist from './Components/Wishlist';
import Bag from './Components/Bag';
import Login from "./Components/Profile/Login";
import SignUp from "./Components/Profile/SignUp";
import ContactUs from "./Components/Profile/ContactUs";
import Orders from "./Components/Profile/Orders"
import Addresses from "./Components/Profile/Addresses"



function App() {


  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Myntraweb />} />
        <Route path='/men' element={<Men />} />
        <Route path='/women' element={<Women />} />
        <Route path='/kids' element={<Kids />} />
        <Route path='/home' element={<Home />} />
        <Route path='/offers' element={<Offers />} />
        <Route path='/wishlist' element={<Wishlist />} />
        <Route path='/bag' element={<Bag />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="/orders" element={<Orders/>}/>
        <Route path="/addresses" element={<Addresses/>}/>


        
      </Routes>

    </>
  )
}

export default App

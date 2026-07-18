import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './screens/login'
import Page from './screens/page'
import Vehicle from './screens/vehicle'
import Pay from './screens/pay'
import Booking from './screens/booking'








import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App() {


  return (
    <>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/page" element={<Page />} />
          <Route path="/vehicle" element={<Vehicle />} />
          <Route path="/pay" element={<Pay />} />
          <Route path="/booking" element={<Booking />} />




        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App

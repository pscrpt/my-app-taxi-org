import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './screens/login'
import Logindriver from './screens/logindriver'
import Page from './screens/page'
import Vehicle from './screens/vehicle'
import Pay from './screens/pay'
import Booking from './screens/booking'
import History from './screens/history'
import Profile from './screens/profile'
import DriverHome from './screens/driverhome'
import DriverRide from './screens/driverride'
import DriverProfile from './screens/driverprofile'
import Language from './screens/language'
import Bank from './screens/bank'
import Paycard from './screens/paycard'
import ChatSupportPage from './screens/chatsupportpage'
import From from './screens/from'
import Before from './screens/before'
import Rideclasspage from './screens/rideclasspage'








import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App() {


  return (
    <>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/logindriver" element={<Logindriver />} />
          <Route path="/page" element={<Page />} />
          <Route path="/vehicle" element={<Vehicle />} />
          <Route path="/pay" element={<Pay />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/history" element={<History />} />
          <Route path="/Profile" element={<Profile />} />
          <Route path="/driverhome" element={<DriverHome />} />
          <Route path="/driverride" element={<DriverRide />} />
          <Route path="/driverprofile" element={<DriverProfile />} />
          <Route path="/language" element={<Language />} />
          <Route path="/bank" element={<Bank />} />
          <Route path="/paycard" element={<Paycard />} />
          <Route path="/from" element={<From />} />
          <Route path="/before" element={<Before />} />
          <Route path="/rideclasspage" element={<Rideclasspage />} />




        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App

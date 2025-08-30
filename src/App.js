import './App.css'
import { useState } from 'react'
import Nav from './components/navbar.jsx'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Maintab from './components/tabs/maintab.jsx'
import Flights from './components/tabs/flights.jsx'
import Hotels from './components/tabs/hotels.jsx'
import Homestays from './components/tabs/homestays.jsx'
import Holidays from './components/tabs/holiday.jsx'
import Trains from './components/tabs/trains.jsx'
import Buses from './components/tabs/buses.jsx'
import Cabs from './components/tabs/cabs.jsx'
import Visa from './components/tabs/visa.jsx'
import Forex from './components/tabs/forex.jsx'
import Insurance from './components/tabs/insurance.jsx'
import Block2 from './components/block2.jsx'
import Addvertisement from './components/addvertisement.jsx'
import Slider from './components/slider.jsx'
import Sponser from './components/sponser.jsx'
import Myblack from './components/myblack.jsx'
import Mythree from './components/mythree.jsx'
import Myprint from './components/myprint.jsx'
import Login from './components/l&l/login.jsx'   
import Language from './components/l&l/language.jsx'
import Landing from './components/landing.jsx'

function App() {
  const [showLogin, setShowLogin] = useState(false)  
  const [showLanguage, setShowLanguage] = useState(false)

  return (
    <div className="mybody">
      <div className="mymain">
        <Router>
          <Nav onLoginClick={() => setShowLogin(true)} 
            onLanguageClick={() => setShowLanguage(true)}/>
          {showLogin && <Login onClose={() => setShowLogin(false)} />}
          {showLanguage && <Language onClose={() => setShowLanguage(false)} />}
          <div className="myhero">
            <Maintab />
            <Routes>
              <Route path="/" element={<Navigate to="/flights" replace />} />
              <Route path="/flights" element={<Flights />} />
              <Route path="/hotels" element={<Hotels />} />
              <Route path="/homestays" element={<Homestays />} />
              <Route path="/holidays" element={<Holidays />} />
              <Route path="/trains" element={<Trains />} />
              <Route path="/buses" element={<Buses />} />
              <Route path="/cabs" element={<Cabs />} />
              <Route path="/visa" element={<Visa />} />
              <Route path="/forex" element={<Forex />} />
              <Route path="/insurance" element={<Insurance />} />
            </Routes>
            
          </div>
          <div className='addnew'>
            <Landing />
          </div>
          <div className="myblock2">
            <Block2 />
            <Addvertisement />
          </div>

          <div className="my_active_slider">
            <Slider />
          </div>

          <div className="mysponsored" style={{ position: 'relative' }}>
            <Sponser />
          </div>

          <div className="myprint">
            <Myprint />
          </div>

          <div className="my_three">
            <Mythree />
          </div>

          <div className="myblack">
            <Myblack />
          </div>
        </Router>

        
      </div>
    </div>
  )
}

export default App

import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/Layout'
import Home from './pages/Home'
import BeautySpa from './pages/BeautySpa'
import MiniMart from './pages/MiniMart'
import Gym from './pages/Gym'
import RealEstate from './pages/RealEstate'
import About from './pages/About'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'

function App() {
  const location = useLocation()
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="beauty-spa" element={<BeautySpa />} />
        <Route path="mini-mart" element={<MiniMart />} />
        <Route path="gym" element={<Gym />} />
        <Route path="real-estate" element={<RealEstate />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
      </Route>
    </Routes>
  )
}

export default App

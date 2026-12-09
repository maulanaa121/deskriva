import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import './App.css'
import Navbar from './Pages/Partials/Navbar'
import Footer from './Pages/Partials/Footer'
import HeroHome from './Pages/Belajar/BelajarSection'


function App() {
  return (
    <BrowserRouter>
        <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/belajar" element={<HeroHome />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import './App.css'
import Navbar from './Pages/Partials/Navbar'
import Footer from './Pages/Partials/Footer'
import HeroHome from './Pages/Belajar/BelajarSection'
import HeroTugas from './Pages/Tugas/HeroTugas'


function App() {
  return (
    <BrowserRouter>
        <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/belajar" element={<HeroHome />} />
        <Route path="/tugas" element={<HeroTugas />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
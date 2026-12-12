import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import './App.css'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import HeroHome from './Pages/Belajar/BelajarSection'
import HeroTugas from './Pages/Tugas/HeroTugas'
import HeroQuiz from './Pages/Quiz/HeroQuiz'


function App() {
  return (
    <BrowserRouter>
        <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/belajar" element={<HeroHome />} />
        <Route path="/tugas" element={<HeroTugas />} />
        <Route path="/quiz" element={<HeroQuiz />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
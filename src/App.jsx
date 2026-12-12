
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './Pages/Home'
import './App.css'

import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'

import HeroHome from './Pages/Belajar/BelajarSection'
import HeroTugas from './Pages/Tugas/HeroTugas'
import HeroQuiz from './Pages/Quiz/HeroQuiz'

import Login from './Pages/Admin/Login'
import Dashboard from './Pages/Admin/Dashboard'

function UserLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Halaman Pengunjung */}
        <Route
          path="/"
          element={
            <UserLayout>
              <Home />
            </UserLayout>
          }
        />

        <Route
          path="/belajar"
          element={
            <UserLayout>
              <HeroHome />
            </UserLayout>
          }
        />

        <Route
          path="/tugas"
          element={
            <UserLayout>
              <HeroTugas />
            </UserLayout>
          }
        />

        <Route
          path="/quiz"
          element={
            <UserLayout>
              <HeroQuiz />
            </UserLayout>
          }
        />

        {/* Halaman Admin */}
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

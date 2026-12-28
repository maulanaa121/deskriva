import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AdminLayout from './components/admin/AdminLayout'
import Home from './Pages/Home'
import './App.css'
import TambahSoal from './Pages/Admin/Soal/TambahSoal'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import EditSoal from './Pages/Admin/Soal/EditSoal'
import HeroHome from './Pages/Belajar/BelajarSection'
import HeroTugas from './Pages/Tugas/HeroTugas'
import HeroQuiz from './Pages/Quiz/HeroQuiz'
import KelolaSoal from './Pages/Admin/Soal/KelolaSoal'
import Login from './Pages/Admin/Login'
import Dashboard from './Pages/Admin/Dashboard'
import AdminRoute from './components/admin/AdminRoute'
import DetailSoal from './Pages/Admin/Soal/DetailSoal'
import RiwayatQuiz from './Pages/Admin/Quiz/RiwayatQuiz'
import VideoList from './Pages/Admin/Video/VideoList'
import TambahVideo from './Pages/Admin/Video/TambahVideo'
import EditVideo from './Pages/Admin/Video/EditVideo'
import VideoPembelajaran from './Pages/Video/VideoPembelajaran'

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
        <Route path="/" element={<UserLayout><Home /></UserLayout>} />
        <Route path="/belajar" element={<UserLayout><HeroHome /></UserLayout>} />
        <Route path="/tugas" element={<UserLayout><HeroTugas /></UserLayout>} />
        <Route path="/quiz" element={<UserLayout><HeroQuiz /></UserLayout>} />
        <Route path="/video-pembelajaran" element={<UserLayout><VideoPembelajaran /></UserLayout>}/>

        {/* Login Admin */}
        <Route path="/admin/login" element={<Login />} />

        {/* Halaman Admin */}
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="soal" element={<KelolaSoal />} />
            <Route path="soal/tambah" element={<TambahSoal />} />
            <Route path="soal/edit/:id" element={<EditSoal />} />
            <Route path="/admin/soal/detail/:id" element={<DetailSoal />} />
            <Route path="quiz" element={<RiwayatQuiz />} />
            <Route path="video/tambah" element={<TambahVideo />} />
            <Route path="video" element={<VideoList />} />
            <Route path="video/edit/:id" element={<EditVideo />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

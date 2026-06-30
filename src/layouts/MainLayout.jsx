import { Outlet } from 'react-router-dom'
import TopBar from '../components/TopBar'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import useScrollToTop from '../hooks/useScrollToTop'

export default function MainLayout() {
  useScrollToTop()
  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

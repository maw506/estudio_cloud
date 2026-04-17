import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import CloudBackground from './components/three/CloudBackground'
import Home from './pages/Home'
import TopicDetail from './pages/TopicDetail'

function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-deepdark font-sans text-slate-200 selection:bg-cyan-500/30">
        <CloudBackground />

        <div className="relative z-10">
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/topic/:slug" element={<TopicDetail />} />
          </Routes>

          <Footer />
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App

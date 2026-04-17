import { Cloud } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import Button from '../ui/Button'
import SectionContainer from './SectionContainer'

const NAV_LINK_CLASS =
  'border-b-2 border-transparent pb-1 text-xs font-bold uppercase tracking-widest text-slate-400 transition-colors hover:border-cyan-400 hover:text-cyan-400'

function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-slate-800/40 bg-slate-950/80 backdrop-blur-xl">
      <SectionContainer as="div" className="flex h-18 items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-3" aria-label="Cloud Mastery Hub - Home">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-purple-600 shadow-[0_0_20px_rgba(34,211,238,0.3)]">
            <Cloud className="h-6 w-6 text-white" />
          </div>
          <div>
            <span className="block text-xl font-black leading-none tracking-tighter text-white">
              CLOUD<span className="text-cyan-400">PATH</span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">Essentials Edition</span>
          </div>
        </Link>

        <div className="hidden gap-10 md:flex">
          <NavLink to="/" className={NAV_LINK_CLASS}>
            Fundamentos
          </NavLink>
          <a href="#" className={NAV_LINK_CLASS}>
            Whitepapers
          </a>
          <a href="#" className={NAV_LINK_CLASS}>
            Laboratorios
          </a>
        </div>

        <Button variant="cyanOutline" className="hidden sm:flex">
          Dashboard
        </Button>
      </SectionContainer>
    </nav>
  )
}

export default Navbar

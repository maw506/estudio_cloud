import { Cloud } from 'lucide-react'
import SectionContainer from './SectionContainer'

const SOCIAL_ITEM_CLASS = 'group flex flex-col items-center gap-2'
const SOCIAL_LABEL_CLASS =
  'text-[10px] font-black uppercase tracking-widest text-slate-500 transition-colors'

function Footer() {
  return (
    <footer className="border-t border-slate-900/50 bg-slate-950/50 px-6 py-16 backdrop-blur-sm">
      <SectionContainer as="div" className="flex flex-col items-center justify-between gap-8 px-0 text-center md:flex-row md:text-left">
        <div>
          <div className="mb-4 flex items-center justify-center gap-2 md:justify-start">
            <Cloud className="h-5 w-5 text-cyan-400" />
            <span className="text-lg font-black text-white">
              CLOUD<span className="text-cyan-400">PATH</span>
            </span>
          </div>
          <p className="max-w-sm text-xs font-medium text-slate-500">
            Acelerando el camino hacia la arquitectura de nube profesional mediante el estudio activo y la documentacion visual.
          </p>
        </div>

        <div className="flex gap-8">
          <a href="#" className={SOCIAL_ITEM_CLASS}>
            <span className={`${SOCIAL_LABEL_CLASS} group-hover:text-cyan-400`}>Twitter</span>
            <div className="h-1 w-1 rounded-full bg-slate-800 transition-all group-hover:scale-[3] group-hover:bg-cyan-400" />
          </a>
          <a href="#" className={SOCIAL_ITEM_CLASS}>
            <span className={`${SOCIAL_LABEL_CLASS} group-hover:text-purple-400`}>LinkedIn</span>
            <div className="h-1 w-1 rounded-full bg-slate-800 transition-all group-hover:scale-[3] group-hover:bg-purple-400" />
          </a>
          <a href="#" className={SOCIAL_ITEM_CLASS}>
            <span className={`${SOCIAL_LABEL_CLASS} group-hover:text-white`}>GitHub</span>
            <div className="h-1 w-1 rounded-full bg-slate-800 transition-all group-hover:scale-[3] group-hover:bg-white" />
          </a>
        </div>
      </SectionContainer>
    </footer>
  )
}

export default Footer

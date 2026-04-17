import { ArrowRight, BookOpen, CheckCircle2, ShieldCheck, Terminal, Zap } from 'lucide-react'
import TopicGrid from '../components/topics/TopicGrid'
import Button from '../components/ui/Button'
import SectionContainer from '../components/layout/SectionContainer'
import { cloudTopics, topicCategories } from '../data/topics'

function Home() {
  return (
    <>
      <header className="relative overflow-hidden px-6 pb-24 pt-40">
        <SectionContainer as="div" className="relative z-10 px-0 text-center">
          <div className="mb-8 inline-flex animate-pulse items-center gap-3 rounded-full border border-purple-500/30 bg-purple-500/5 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-purple-300">
            <Terminal className="h-4 w-4" />
            <span>AWS Cloud Practitioner Prep</span>
          </div>

          <h1 className="mb-8 text-5xl font-black leading-none tracking-tighter text-white md:text-8xl">
            Dominando la <br />
            <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Arquitectura
            </span>
          </h1>

          <p className="mx-auto mb-12 max-w-3xl text-lg font-light leading-relaxed text-slate-400 md:text-xl">
            Mi bitacora interactiva de preparacion para entrevistas tecnicas. Desde los pilares de{' '}
            <span className="font-medium text-white">AWS Cloud Essentials</span> hasta patrones complejos de escalabilidad.
          </p>

          <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
            <Button className="w-full sm:w-auto">
              Continuar Ruta
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button variant="ghost" className="w-full sm:w-auto">
              <BookOpen className="h-5 w-5 text-cyan-400" />
              Ver Glosario
            </Button>
          </div>
        </SectionContainer>
      </header>

      <main className="pb-32">
        <SectionContainer as="div">
          <TopicGrid topics={cloudTopics} categories={topicCategories} />

          <section className="group relative mt-32">
            <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-r from-purple-500/20 to-cyan-500/20 opacity-50 blur-xl" />

            <div className="relative grid grid-cols-1 gap-12 overflow-hidden rounded-[2rem] border border-slate-800/50 bg-slate-900/60 p-10 backdrop-blur-3xl md:grid-cols-3">
              <div className="absolute -right-32 -top-32 h-64 w-64 rounded-full bg-cyan-500/5 blur-[80px]" />

              <div className="flex flex-col items-center gap-4 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-500/20 bg-cyan-500/10 transition-transform duration-500 group-hover:scale-110">
                  <CheckCircle2 className="h-8 w-8 text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
                </div>
                <div>
                  <div className="text-4xl font-black text-white">03/08</div>
                  <div className="mt-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Modulos Core</div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-500/20 bg-purple-500/10 transition-transform duration-500 group-hover:scale-110">
                  <ShieldCheck className="h-8 w-8 text-purple-400 drop-shadow-[0_0_8px_rgba(168,85,247,0.6)]" />
                </div>
                <div>
                  <div className="text-4xl font-black text-white">Ready</div>
                  <div className="mt-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Foundational Exam</div>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/20 bg-amber-500/10 transition-transform duration-500 group-hover:scale-110">
                  <Zap className="h-8 w-8 text-amber-400 drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
                </div>
                <div>
                  <div className="text-4xl font-black text-white">High</div>
                  <div className="mt-1 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Tech Interview Fit</div>
                </div>
              </div>
            </div>
          </section>
        </SectionContainer>
      </main>
    </>
  )
}

export default Home

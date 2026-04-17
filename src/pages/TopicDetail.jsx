import { Link, useParams } from 'react-router-dom'
import { cloudTopics } from '../data/topics'
import SectionContainer from '../components/layout/SectionContainer'

function TopicDetail() {
  const { slug } = useParams()
  const topic = cloudTopics.find((item) => item.slug === slug)

  if (!topic) {
    return (
      <SectionContainer as="main" className="pt-40 pb-24">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-8 backdrop-blur-md">
          <p className="text-lg text-white">Tema no encontrado.</p>
          <Link to="/" className="mt-4 inline-block text-cyan-400 transition-colors hover:text-cyan-300">
            Volver al Hub
          </Link>
        </div>
      </SectionContainer>
    )
  }

  return (
    <SectionContainer as="main" className="pt-40 pb-24">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 backdrop-blur-md md:p-12">
        <span className="rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">
          Topic Detail
        </span>

        <h1 className="mt-6 text-4xl font-black tracking-tight text-white md:text-5xl">{topic.title}</h1>
        <p className="mt-4 max-w-3xl text-slate-400">{topic.description}</p>

        <div className="mt-8 flex flex-wrap gap-2">
          {topic.tags.map((tag) => (
            <span key={tag} className="rounded-md border border-cyan-900/30 bg-slate-950 px-2 py-1 text-[10px] text-cyan-300/90">
              {tag}
            </span>
          ))}
        </div>

        <p className="mt-10 text-sm uppercase tracking-[0.16em] text-slate-500">
          Placeholder para contenido interactivo de estudio del servicio: <span className="text-cyan-400">{topic.slug}</span>
        </p>

        <Link to="/" className="mt-8 inline-block text-cyan-400 transition-colors hover:text-cyan-300">
          ← Volver al Hub
        </Link>
      </div>
    </SectionContainer>
  )
}

export default TopicDetail

import { useMemo, useState } from 'react'
import TopicCard from './TopicCard'

const ACTIVE_FILTER_CLASS =
  'border-cyan-400 bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(34,211,238,0.4)]'
const INACTIVE_FILTER_CLASS =
  'border-slate-700 bg-slate-800/50 text-slate-400 hover:border-slate-600 hover:text-white'

function TopicGrid({ topics, categories }) {
  const [activeTab, setActiveTab] = useState('all')

  const filteredTopics = useMemo(() => {
    return topics.filter((topic) => activeTab === 'all' || topic.category === activeTab)
  }, [activeTab, topics])

  return (
    <>
      <div className="mb-16 flex flex-col items-center justify-between gap-8 rounded-3xl border border-slate-800/50 bg-slate-900/50 p-6 backdrop-blur-md md:flex-row">
        <div className="flex-1">
          <h2 className="mb-2 text-2xl font-black uppercase tracking-tight text-white">Esenciales del Cloud</h2>
          <div className="flex items-center gap-2">
            <div className="h-2 w-32 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-[45%] bg-cyan-500" />
            </div>
            <span className="text-xs font-bold text-cyan-400">45% COMPLETADO</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {categories.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`rounded-xl border px-5 py-2.5 text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === id ? ACTIVE_FILTER_CLASS : INACTIVE_FILTER_CLASS
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        {filteredTopics.map((topic) => (
          <TopicCard key={topic.id} topic={topic} />
        ))}
      </div>
    </>
  )
}

export default TopicGrid

import { BarChart3, Cloud, Cpu, Database, Globe, Layers, MessageSquare, ShieldAlert } from 'lucide-react'
import { Link } from 'react-router-dom'
import Badge from '../ui/Badge'
import Card from '../ui/Card'

const iconMap = {
  cloud: Cloud,
  shieldAlert: ShieldAlert,
  globe: Globe,
  cpu: Cpu,
  database: Database,
  layers: Layers,
  barChart3: BarChart3,
  messageSquare: MessageSquare,
}

const STATUS_LABEL = {
  studying: 'Estudiando',
  completed: 'Dominado',
  pending: 'Pendiente',
}

const CARD_HALO_CLASS =
  'absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 opacity-20 blur transition duration-500 group-hover:opacity-60'

const TAG_CLASS = 'rounded-md border border-cyan-900/30 bg-slate-950 px-2 py-1 text-[9px] text-cyan-300/80'

function TopicCard({ topic }) {
  const { id, slug, title, iconKey, description, status, tags, level } = topic
  const Icon = iconMap[iconKey] ?? Cloud

  return (
    <Link to={`/topic/${slug}`} className="group relative block" onClick={() => console.log(`Open topic ${id}`)}>
      <div className={CARD_HALO_CLASS} />
      <Card className="relative p-6 transition-all duration-300 hover:-translate-y-1.5">
        <div className="mb-4 flex items-start justify-between">
          <div className="rounded-xl border border-slate-700 bg-slate-800/80 p-3 shadow-[0_0_15px_rgba(34,211,238,0.1)]">
            <Icon className="h-6 w-6 text-cyan-400" />
          </div>

          <div className="flex flex-col items-end gap-1">
            <Badge status={status}>{STATUS_LABEL[status] ?? STATUS_LABEL.pending}</Badge>
            <span className="text-[8px] uppercase tracking-tighter text-slate-500">Level: {level}</span>
          </div>
        </div>

        <h3 className="mb-2 text-lg font-bold text-white transition-colors group-hover:text-cyan-400">{title}</h3>
        <p className="mb-4 min-h-[60px] text-sm leading-relaxed text-slate-400">{description}</p>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className={TAG_CLASS}>
              {tag}
            </span>
          ))}
        </div>
      </Card>
    </Link>
  )
}

export default TopicCard

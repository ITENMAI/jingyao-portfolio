import { nav } from '../data/site'
import './rail.css'

/** 右侧章节刻度：桌面宽屏才显示 */
export default function Rail({ active, progress }) {
  const items = [
    { id: 'top', label: 'TOP' },
    ...nav.map((n) => ({ id: n.id, label: n.en })),
  ]

  return (
    <aside className="rail" aria-hidden="true">
      <span className="rail__progress">
        <i style={{ transform: `scaleY(${progress})` }} />
      </span>
      <ul>
        {items.map((item, i) => (
          <li key={item.id} className={active === item.id ? 'is-active' : ''}>
            <span className="rail__num">{String(i).padStart(2, '0')}</span>
            <span className="rail__label">{item.label}</span>
          </li>
        ))}
      </ul>
    </aside>
  )
}

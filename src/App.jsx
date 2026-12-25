import { useEffect, useMemo, useState } from 'react'
import { nav } from './data/site'
import { useActiveSection } from './hooks'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Profile from './components/Profile'
import Work from './components/Work'
import Wall from './components/Wall'
import Capabilities from './components/Capabilities'
import Contact from './components/Contact'
import Rail from './components/Rail'

export default function App() {
  const ids = useMemo(() => ['top', ...nav.map((n) => n.id)], [])
  const active = useActiveSection(ids)
  const [progress, setProgress] = useState(0)

  // 右侧刻度条的阅读进度
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0)
        raf = 0
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="app">
      <div className="noise" aria-hidden="true" />
      <div className="aurora-bg" aria-hidden="true" />
      <Nav />

      <main>
        <Hero />

        <div className="page-body">
          <Profile />
          <Work />
          <Wall />
          <Capabilities />
          <Contact />
        </div>
      </main>

      <Rail active={active} progress={progress} />
    </div>
  )
}

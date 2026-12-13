import { useEffect, useState } from 'react'

// Returns the id of the section currently crossing the middle of the viewport,
// or '' when none is (e.g. while the hero is on screen).
export default function useActiveSection(ids) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const visible = new Set()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)))
        setActive(ids.find((id) => visible.has(id)) || '')
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [ids])
  return active
}

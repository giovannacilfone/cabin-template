import { useEffect, useLayoutEffect, useRef, useState } from 'react'

export default function usePopover() {
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState({ v: 'bottom', h: 'left' })
  const root = useRef(null)
  const btn = useRef(null)
  const panel = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e) => {
      if (root.current && !root.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btn.current?.focus()
      }
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('touchstart', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('touchstart', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  useLayoutEffect(() => {
    if (!open || !btn.current || !panel.current) return
    const r = btn.current.getBoundingClientRect()
    const ph = panel.current.offsetHeight
    const pw = panel.current.offsetWidth
    const below = window.innerHeight - r.bottom
    const above = r.top
    setPos({
      v: below >= ph + 12 || below >= above ? 'bottom' : 'top',
      h: r.left + pw > window.innerWidth - 8 ? 'right' : 'left',
    })
  }, [open])

  return { open, setOpen, pos, root, btn, panel }
}

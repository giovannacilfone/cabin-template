import { useState } from 'react'
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'
import usePopover from './usePopover'
import { MONTHS, formatDate, fromISO, toISO, todayISO } from './dates'

const DAYS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do']

export default function DatePicker({ value, onChange, min, rangeFrom, rangeTo, placeholder = 'Elegir fecha', invalid, triggerRef }) {
  const { open, setOpen, pos, root, btn, panel } = usePopover()
  const minISO = min || todayISO()
  const startView = () => {
    const d = fromISO(value || rangeFrom || minISO)
    return { y: d.getFullYear(), m: d.getMonth() }
  }
  const [view, setView] = useState(startView)

  const toggle = () => {
    if (!open) setView(startView())
    setOpen(!open)
  }
  const go = (delta) => {
    const d = new Date(view.y, view.m + delta, 1)
    setView({ y: d.getFullYear(), m: d.getMonth() })
  }

  const offset = (new Date(view.y, view.m, 1).getDay() + 6) % 7
  const total = new Date(view.y, view.m + 1, 0).getDate()
  const cells = [...Array(offset).fill(null), ...Array.from({ length: total }, (_, i) => i + 1)]
  const today = todayISO()
  const prevDisabled = toISO(new Date(view.y, view.m, 0)) < minISO

  return (
    <div className="fld" ref={root}>
      <button
        type="button"
        ref={(el) => {
          btn.current = el
          if (triggerRef) triggerRef.current = el
        }}
        className={`fld__btn ${open ? 'is-open' : ''} ${value ? '' : 'is-empty'} ${invalid ? 'is-invalid' : ''}`}
        onClick={toggle}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span>{value ? formatDate(value) : placeholder}</span>
        <CalendarDays size={18} strokeWidth={1.6} />
      </button>

      {open && (
        <div ref={panel} className={`pop pop--cal pop--${pos.v} pop--${pos.h}`} role="dialog" aria-label="Calendario">
          <div className="cal__head">
            <button type="button" className="cal__nav" onClick={() => go(-1)} disabled={prevDisabled} aria-label="Mes anterior">
              <ChevronLeft size={18} />
            </button>
            <strong>
              {MONTHS[view.m]} {view.y}
            </strong>
            <button type="button" className="cal__nav" onClick={() => go(1)} aria-label="Mes siguiente">
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="cal__grid cal__dow">
            {DAYS.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="cal__grid">
            {cells.map((day, i) => {
              if (!day) return <span key={`e${i}`} />
              const iso = toISO(new Date(view.y, view.m, day))
              const disabled = iso < minISO
              const inRange = rangeFrom && rangeTo && iso > rangeFrom && iso < rangeTo
              const cls = [
                'cal__day',
                iso === value ? 'is-selected' : '',
                inRange ? 'is-range' : '',
                (iso === rangeFrom || iso === rangeTo) && iso !== value ? 'is-edge' : '',
                iso === today ? 'is-today' : '',
              ].join(' ')
              return (
                <button
                  key={iso}
                  type="button"
                  className={cls}
                  disabled={disabled}
                  onClick={() => {
                    onChange(iso)
                    setOpen(false)
                  }}
                >
                  {day}
                </button>
              )
            })}
          </div>
          {value && (
            <div className="cal__foot">
              <button
                type="button"
                onClick={() => {
                  onChange('')
                  setOpen(false)
                }}
              >
                Borrar fecha
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

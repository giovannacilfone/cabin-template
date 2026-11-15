import { useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import usePopover from './usePopover'

export default function Select({ value, onChange, options, placeholder = 'Elegir', invalid }) {
  const { open, setOpen, pos, root, btn, panel } = usePopover()
  const selected = options.findIndex((o) => o.value === value)
  const [active, setActive] = useState(0)

  const openList = () => {
    setActive(Math.max(selected, 0))
    setOpen(true)
  }
  const pick = (i) => {
    onChange(options[i].value)
    setOpen(false)
    btn.current?.focus()
  }

  const onKeyDown = (e) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault()
        openList()
      }
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, options.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      pick(active)
    }
  }

  return (
    <div className="fld" ref={root}>
      <button
        type="button"
        ref={btn}
        className={`fld__btn ${open ? 'is-open' : ''} ${selected < 0 ? 'is-empty' : ''} ${invalid ? 'is-invalid' : ''}`}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{selected >= 0 ? options[selected].label : placeholder}</span>
        <ChevronDown size={18} strokeWidth={1.6} className={open ? 'is-flipped' : ''} />
      </button>

      {open && (
        <ul ref={panel} className={`pop pop--list pop--${pos.v} pop--${pos.h}`} role="listbox">
          {options.map((o, i) => (
            <li
              key={o.value}
              role="option"
              aria-selected={i === selected}
              className={`opt ${i === active ? 'is-active' : ''} ${i === selected ? 'is-selected' : ''}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => pick(i)}
            >
              <span>{o.label}</span>
              {i === selected && <Check size={16} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

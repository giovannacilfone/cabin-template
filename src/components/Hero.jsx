import { useRef, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { site } from '../config/site'
import DatePicker from './ui/DatePicker'
import Select from './ui/Select'
import { useToast } from './ui/Toast'
import { addDays, formatDate, todayISO } from './ui/dates'

const guestOptions = [1, 2, 3, 4, 5, 6].map((n) => ({ value: String(n), label: `${n} ${n === 1 ? 'persona' : 'personas'}` }))

export default function Hero() {
  const { hero, contact } = site
  const toast = useToast()
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')
  const outRef = useRef(null)

  const pickIn = (v) => {
    setCheckIn(v)
    if (v && (!checkOut || checkOut <= v)) {
      setCheckOut('')
      setTimeout(() => outRef.current?.click(), 80)
    }
  }

  const submit = (e) => {
    e.preventDefault()
    if (!checkIn || !checkOut) {
      toast('Elegí las fechas de ingreso y egreso para consultar.', 'error')
      return
    }
    const msg = `Hola! Quisiera consultar disponibilidad.\n• Ingreso: ${formatDate(checkIn)}\n• Egreso: ${formatDate(checkOut)}\n• Personas: ${guests}`
    toast('Te llevamos a WhatsApp para confirmar la disponibilidad.', 'success')
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank')
  }

  return (
    <section id="top" className="hero">
      <img className="hero__img" src={hero.image} alt="" />
      <div className="hero__shade" />

      <form className="booking" onSubmit={submit} noValidate>
        <h3 className="booking__title">Planificá tu escapada</h3>
        <div>
          <span className="fld-label">Ingreso</span>
          <DatePicker value={checkIn} onChange={pickIn} min={todayISO()} rangeFrom={checkIn} rangeTo={checkOut} placeholder="Elegir fecha" />
        </div>
        <div>
          <span className="fld-label">Egreso</span>
          <DatePicker
            value={checkOut}
            onChange={setCheckOut}
            min={checkIn ? addDays(checkIn, 1) : addDays(todayISO(), 1)}
            rangeFrom={checkIn}
            rangeTo={checkOut}
            placeholder="Elegir fecha"
            triggerRef={outRef}
          />
        </div>
        <div>
          <span className="fld-label">Personas</span>
          <Select value={guests} onChange={setGuests} options={guestOptions} />
        </div>
        <button className="btn">
          <MessageCircle size={18} />
          {hero.cta}
        </button>
      </form>
    </section>
  )
}

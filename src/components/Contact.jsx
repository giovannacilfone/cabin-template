import { useRef, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { site } from '../config/site'
import DatePicker from './ui/DatePicker'
import Select from './ui/Select'
import { useToast } from './ui/Toast'
import { addDays, formatDate, todayISO } from './ui/dates'

const guestOptions = [1, 2, 3, 4, 5, 6].map((n) => ({ value: String(n), label: `${n} ${n === 1 ? 'persona' : 'personas'}` }))
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
const phoneOk = (v) => /^[+\d\s()-]+$/.test(v.trim()) && v.replace(/\D/g, '').length >= 8

export default function Contact() {
  const { contact } = site
  const toast = useToast()
  const [f, setF] = useState({ name: '', email: '', phone: '', checkIn: '', checkOut: '', guests: '2', msg: '' })
  const [errors, setErrors] = useState({})
  const outRef = useRef(null)

  const clear = (...keys) => setErrors((e) => Object.fromEntries(Object.entries(e).filter(([k]) => !keys.includes(k))))
  const set = (k) => (e) => {
    setF({ ...f, [k]: e.target.value })
    clear(k, ...(k === 'email' || k === 'phone' ? ['email', 'phone'] : []))
  }
  const pickIn = (v) => {
    const reset = v && (!f.checkOut || f.checkOut <= v)
    setF({ ...f, checkIn: v, checkOut: reset ? '' : f.checkOut })
    clear('checkIn')
    if (reset) setTimeout(() => outRef.current?.click(), 80)
  }

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (!f.name.trim()) err.name = 'Contanos tu nombre.'

    const hasEmail = f.email.trim() !== ''
    const hasPhone = f.phone.trim() !== ''
    if (!hasEmail && !hasPhone) {
      err.email = 'Dejanos un email o un teléfono.'
      err.phone = 'Dejanos un teléfono o un email.'
    } else {
      if (hasEmail && !emailOk(f.email)) err.email = 'El email no parece válido.'
      if (hasPhone && !phoneOk(f.phone)) err.phone = 'El teléfono no parece válido.'
    }

    if (!f.checkIn) err.checkIn = 'Elegí la fecha de ingreso.'
    if (!f.checkOut) err.checkOut = 'Elegí la fecha de egreso.'
    if (!f.msg.trim()) err.msg = 'Contanos qué estás buscando.'

    setErrors(err)
    if (Object.keys(err).length) {
      toast('Completá los campos marcados para enviar tu consulta.', 'error')
      return
    }

    const contactLine = [hasPhone && `Tel: ${f.phone.trim()}`, hasEmail && `Email: ${f.email.trim()}`].filter(Boolean).join('\n')
    const text = `Hola! Soy ${f.name.trim()}.\nFechas: ${formatDate(f.checkIn)} al ${formatDate(f.checkOut)}\nPersonas: ${f.guests}\n${contactLine}\n\n${f.msg.trim()}`
    toast('¡Gracias! Te llevamos a WhatsApp para enviar tu consulta.', 'success')
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank')
  }

  const input = (key, props) => (
    <div>
      <input value={f[key]} onChange={set(key)} aria-invalid={!!errors[key]} className={errors[key] ? 'is-invalid' : ''} {...props} />
      {errors[key] && <p className="fld-error">{errors[key]}</p>}
    </div>
  )

  return (
    <section id="contacto" className="section contact">
      <div className="container contact__grid">
        <div className="reveal">
          <p className="eyebrow eyebrow--light">Reservas</p>
          <h2>Tu escapada empieza con un mensaje</h2>
          <p className="lead">
            Contanos fechas y cuántos son, y te respondemos en el día con disponibilidad y la mejor tarifa.
          </p>
          <ul className="contact__list">
            <li>
              <span>WhatsApp</span>
              <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer">
                {contact.phone}
              </a>
            </li>
            <li>
              <span>Email</span>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <span>Dirección</span>
              {contact.address}
            </li>
          </ul>
        </div>

        <form className="form reveal" onSubmit={submit} noValidate>
          {input('name', { placeholder: 'Nombre y apellido', autoComplete: 'name' })}

          <div className="form__row">
            {input('email', { type: 'email', placeholder: 'Email', autoComplete: 'email' })}
            {input('phone', { type: 'tel', placeholder: 'Teléfono', autoComplete: 'tel' })}
          </div>
          <p className="form__hint">Con uno de los dos alcanza.</p>

          <div className="form__row">
            <div>
              <span className="fld-label">Ingreso</span>
              <DatePicker
                value={f.checkIn}
                onChange={pickIn}
                min={todayISO()}
                rangeFrom={f.checkIn}
                rangeTo={f.checkOut}
                placeholder="Elegir fecha"
                invalid={!!errors.checkIn}
              />
              {errors.checkIn && <p className="fld-error">{errors.checkIn}</p>}
            </div>
            <div>
              <span className="fld-label">Egreso</span>
              <DatePicker
                value={f.checkOut}
                onChange={(v) => {
                  setF({ ...f, checkOut: v })
                  clear('checkOut')
                }}
                min={f.checkIn ? addDays(f.checkIn, 1) : addDays(todayISO(), 1)}
                rangeFrom={f.checkIn}
                rangeTo={f.checkOut}
                placeholder="Elegir fecha"
                triggerRef={outRef}
                invalid={!!errors.checkOut}
              />
              {errors.checkOut && <p className="fld-error">{errors.checkOut}</p>}
            </div>
          </div>

          <div>
            <span className="fld-label">Personas</span>
            <Select value={f.guests} onChange={(v) => setF({ ...f, guests: v })} options={guestOptions} />
          </div>

          <div>
            <textarea
              rows="4"
              placeholder="Contanos qué estás buscando"
              value={f.msg}
              onChange={set('msg')}
              aria-invalid={!!errors.msg}
              className={errors.msg ? 'is-invalid' : ''}
            />
            {errors.msg && <p className="fld-error">{errors.msg}</p>}
          </div>

          <button className="btn">
            <MessageCircle size={18} />
            Enviar por WhatsApp
          </button>
        </form>
      </div>
    </section>
  )
}

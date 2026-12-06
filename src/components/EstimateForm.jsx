import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  ImagePlus,
  Loader2,
  Mail,
  MessageSquareText,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react'
import { business, formOptions, mailHref, smsHref, telHref } from '../data/businessData.js'
import { useEstimate } from '../context/EstimateContext.jsx'
import Reveal from './ui/Reveal.jsx'

const initial = {
  name: '',
  phone: '',
  email: '',
  address: '',
  contact: '',
  services: [],
  frequency: '',
  details: '',
}

const digits = (v) => v.replace(/\D/g, '')
function formatPhone(v) {
  let d = digits(v)
  if (d.length === 11 && d.startsWith('1')) d = d.slice(1)
  d = d.slice(0, 10)
  if (d.length < 4) return d
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
}

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  const d = digits(v.phone)
  if (!d) e.phone = 'Please enter a phone number so we can reach you.'
  else if (!(d.length === 10 || (d.length === 11 && d.startsWith('1')))) e.phone = 'Please enter a valid 10-digit US phone number.'
  if (v.email.trim()) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'That email address doesn’t look quite right.'
  } else if (v.contact === 'Email') e.email = 'Add an email address, since you prefer to be contacted by email.'
  if (v.address.trim().length < 5) e.address = 'Please enter the property address (street and city).'
  if (!v.contact) e.contact = 'Choose how you’d like us to contact you.'
  if (!v.services.length) e.services = 'Select at least one service.'
  if (!v.frequency) e.frequency = 'Choose how often you need service.'
  if (v.services.includes('Other') && v.details.trim().length < 5)
    e.details = 'Tell us a little about the “Other” service you need.'
  if (v.details.length > 1000) e.details = 'Please keep details under 1,000 characters.'
  return e
}

const fieldOrder = ['name', 'phone', 'email', 'address', 'contact', 'services', 'frequency', 'details']

function Req() {
  return (
    <>
      <span className="text-turf" aria-hidden="true">
        {' '}
        *
      </span>
      <span className="sr-only"> (required)</span>
    </>
  )
}

function FieldError({ id, msg }) {
  return (
    <AnimatePresence initial={false}>
      {msg && (
        <motion.p
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-2 flex items-start gap-1.5 text-[0.8rem] font-semibold text-red-800"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  )
}

function PhotoUpload({ files, setFiles, error, setError }) {
  const inputRef = useRef(null)
  const [drag, setDrag] = useState(false)
  const { maxFiles, maxSizeMB, accept, acceptLabel } = formOptions.upload

  useEffect(() => () => files.forEach((f) => f.url && URL.revokeObjectURL(f.url)), []) // eslint-disable-line react-hooks/exhaustive-deps

  const add = (list) => {
    const incoming = [...list]
    const problems = []
    const next = [...files]
    for (const file of incoming) {
      const isHeic = /\.(heic|heif)$/i.test(file.name)
      if (!accept.includes(file.type) && !isHeic) {
        problems.push(`“${file.name}” isn’t a supported image (${acceptLabel}).`)
        continue
      }
      if (file.size > maxSizeMB * 1024 * 1024) {
        problems.push(`“${file.name}” is larger than ${maxSizeMB} MB.`)
        continue
      }
      if (next.length >= maxFiles) {
        problems.push(`You can attach up to ${maxFiles} photos.`)
        break
      }
      const previewable = /image\/(jpeg|png|webp)/.test(file.type)
      next.push({ file, id: `${file.name}-${file.size}-${file.lastModified}`, url: previewable ? URL.createObjectURL(file) : null })
    }
    setFiles(next.filter((f, i, arr) => arr.findIndex((x) => x.id === f.id) === i))
    setError(problems.length ? problems.join(' ') : '')
  }

  const remove = (id) => {
    const f = files.find((x) => x.id === id)
    if (f?.url) URL.revokeObjectURL(f.url)
    setFiles(files.filter((x) => x.id !== id))
    setError('')
  }

  return (
    <div>
      <p className="field-label" id="photos-label">
        Photos of your yard <span className="font-medium text-moss">(optional)</span>
      </p>
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDrag(true)
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDrag(false)
          add(e.dataTransfer.files)
        }}
        className={`flex flex-col items-center justify-center gap-2 rounded-[3px] border border-dashed px-4 py-6 text-center transition-colors ${
          drag ? 'border-turf bg-lime/10' : 'border-moss/35 bg-white'
        }`}
      >
        <ImagePlus className="h-6 w-6 text-turf" aria-hidden="true" />
        <p className="text-sm text-moss">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="font-bold text-forest underline decoration-turf decoration-2 underline-offset-4 hover:text-turf"
            aria-describedby="photos-help"
          >
            Choose photos
          </button>{' '}
          <span className="hidden sm:inline">or drag them here</span>
        </p>
        <p id="photos-help" className="text-xs text-moss/80">
          Up to {maxFiles} images · {acceptLabel} · max {maxSizeMB} MB each
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={[...accept, '.heic', '.heif'].join(',')}
          multiple
          className="sr-only"
          tabIndex={-1}
          aria-labelledby="photos-label"
          onChange={(e) => {
            add(e.target.files)
            e.target.value = ''
          }}
        />
      </div>
      {files.length > 0 && (
        <ul className="mt-3 grid grid-cols-4 gap-2" aria-label="Attached photos">
          {files.map((f) => (
            <li key={f.id} className="group relative aspect-square overflow-hidden rounded-[3px] bg-beige">
              {f.url ? (
                <img src={f.url} alt={f.file.name} className="h-full w-full object-cover" />
              ) : (
                <span className="grid h-full w-full place-items-center p-1 text-center text-[0.6rem] font-semibold break-all text-moss">{f.file.name}</span>
              )}
              <button
                type="button"
                onClick={() => remove(f.id)}
                aria-label={`Remove ${f.file.name}`}
                className="absolute top-1 right-1 grid h-7 w-7 place-items-center rounded-full bg-charcoal/80 text-white hover:bg-charcoal"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <FieldError id="photos-error" msg={error} />
    </div>
  )
}

export default function EstimateForm() {
  const [values, setValues] = useState(initial)
  const [touched, setTouched] = useState({})
  const [errors, setErrors] = useState({})
  const [files, setFiles] = useState([])
  const [fileError, setFileError] = useState('')
  const [status, setStatus] = useState('idle')
  const [showSummary, setShowSummary] = useState(false)
  const { prefill } = useEstimate()
  const formRef = useRef(null)
  const successRef = useRef(null)
  const uid = useId()
  const id = (n) => `${uid}-${n}`

  // Pre-fill from "Request service" / map buttons elsewhere on the page.
  useEffect(() => {
    if (!prefill.nonce) return
    setStatus((s) => (s === 'success' ? 'idle' : s))
    setValues((v) => ({
      ...v,
      services: prefill.service && !v.services.includes(prefill.service) ? [...v.services, prefill.service] : v.services,
      address: prefill.area && !v.address.trim() ? `${prefill.area}, OH` : v.address,
    }))
    const t = setTimeout(() => {
      const el = document.getElementById(id('name'))
      el?.focus({ preventScroll: true })
    }, 700)
    return () => clearTimeout(t)
  }, [prefill.nonce]) // eslint-disable-line react-hooks/exhaustive-deps

  const set = (name, value) => {
    const next = { ...values, [name]: value }
    setValues(next)
    if (touched[name] || showSummary) setErrors(validate(next))
  }
  const blur = (name) => {
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors(validate(values))
  }
  const toggleService = (s) => {
    const list = values.services.includes(s) ? values.services.filter((x) => x !== s) : [...values.services, s]
    setTouched((t) => ({ ...t, services: true }))
    const next = { ...values, services: list }
    setValues(next)
    setErrors(validate(next))
  }

  const err = (n) => (touched[n] || showSummary ? errors[n] : undefined)

  const onSubmit = async (e) => {
    e.preventDefault()
    const v = validate(values)
    setErrors(v)
    setShowSummary(true)
    setTouched(Object.fromEntries(fieldOrder.map((f) => [f, true])))
    const first = fieldOrder.find((f) => v[f])
    if (first) {
      const el = formRef.current.querySelector(`[name="${first}"]`)
      const target = el?.type === 'radio' || el?.type === 'checkbox' ? el.closest('fieldset') : el
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      target?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
      el?.focus({ preventScroll: true })
      return
    }
    setFileError('')
    setStatus('submitting')
    // SIMULATED SUBMISSION — this prototype does not send data anywhere.
    // Replace with a real endpoint (e.g. form service, CRM or serverless function).
    await new Promise((r) => setTimeout(r, 1600))
    setStatus('success')
  }

  const reset = () => {
    files.forEach((f) => f.url && URL.revokeObjectURL(f.url))
    setValues(initial)
    setTouched({})
    setErrors({})
    setFiles([])
    setFileError('')
    setShowSummary(false)
    setStatus('idle')
  }

  const errorCount = Object.keys(errors).length
  const firstName = values.name.trim().split(/\s+/)[0]

  return (
    <section id="estimate" aria-labelledby="estimate-title" className="on-dark relative isolate overflow-hidden bg-forest-ink py-20 text-white sm:py-28 lg:py-32">
      <div className="stripes-bg pointer-events-none absolute inset-0 -z-10 opacity-70" aria-hidden="true" />
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left: pitch + alternatives */}
        <div className="lg:col-span-5 lg:pt-4">
          <Reveal>
            <p className="eyebrow text-lime">Free estimate</p>
            <h2 id="estimate-title" className="mt-5 text-[2.35rem] leading-[1.05] sm:text-5xl lg:text-[3.4rem]">
              Let’s make your lawn the best-looking one <span className="text-lime italic">on the block.</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
              Tell us what your property needs. Getting started is easy, and estimates are free.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-4 text-[0.95rem] text-white/85">
              {['Takes about two minutes', 'No obligation, no pressure', 'Photos help us quote faster'].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-lime/15">
                    <Check className="h-3.5 w-3.5 text-lime" aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 border-t border-white/15 pt-8">
            <p className="text-[0.66rem] font-bold tracking-[0.22em] text-white/50 uppercase">Prefer to talk?</p>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <a href={telHref} className="flex items-center gap-3 rounded-[3px] border border-white/15 px-4 py-3 hover:border-lime/60 hover:bg-white/5">
                <Phone className="h-4 w-4 text-lime" aria-hidden="true" />
                <span className="text-sm font-bold">Call us</span>
              </a>
              <a href={smsHref(business.sms.photoMessage)} className="flex items-center gap-3 rounded-[3px] border border-white/15 px-4 py-3 hover:border-lime/60 hover:bg-white/5">
                <MessageSquareText className="h-4 w-4 text-lime" aria-hidden="true" />
                <span className="text-sm font-bold">Text a photo</span>
              </a>
              <a href={mailHref} className="flex items-center gap-3 rounded-[3px] border border-white/15 px-4 py-3 hover:border-lime/60 hover:bg-white/5">
                <Mail className="h-4 w-4 text-lime" aria-hidden="true" />
                <span className="text-sm font-bold">Email</span>
              </a>
            </div>
            <p className="mt-5 flex items-center gap-2 text-sm text-white/60">
              <Clock className="h-4 w-4" aria-hidden="true" /> {business.hoursShort}
            </p>
          </Reveal>
        </div>

        {/* Right: form */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="relative rounded-[4px] bg-cream text-charcoal shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)]">
            <AnimatePresence mode="wait" initial={false}>
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-7 sm:p-12"
                  role="status"
                  onAnimationComplete={() => {
                    const el = successRef.current
                    if (!el || document.activeElement === el) return
                    const r = el.getBoundingClientRect()
                    if (r.top < 80 || r.bottom > window.innerHeight) el.scrollIntoView({ block: 'center', behavior: 'smooth' })
                    el.focus({ preventScroll: true })
                  }}
                >
                  <div ref={successRef} tabIndex={-1} className="outline-none">
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-lime text-forest-ink">
                      <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 text-4xl text-forest">Thanks{firstName ? `, ${firstName}` : ''}! Request received.</h3>
                    <p className="mt-4 max-w-lg leading-relaxed text-moss">
                      In a live version of this site, the {business.name} team would review your property details and reach out by{' '}
                      <strong className="text-charcoal">{values.contact.toLowerCase()}</strong> to talk through your estimate.
                    </p>
                  </div>
                  <dl className="mt-8 grid gap-4 rounded-[3px] border border-line bg-white p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-bold tracking-wider text-moss uppercase">Services</dt>
                      <dd className="mt-1 font-semibold">{values.services.join(', ')}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold tracking-wider text-moss uppercase">Frequency</dt>
                      <dd className="mt-1 font-semibold">{values.frequency}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs font-bold tracking-wider text-moss uppercase">Property</dt>
                      <dd className="mt-1 font-semibold">{values.address}</dd>
                    </div>
                    {files.length > 0 && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs font-bold tracking-wider text-moss uppercase">Photos</dt>
                        <dd className="mt-1 font-semibold">{files.length} attached</dd>
                      </div>
                    )}
                  </dl>
                  <p className="mt-6 flex items-start gap-2 rounded-[3px] bg-beige p-4 text-[0.8rem] leading-relaxed text-moss">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8a5a00]" aria-hidden="true" />
                    <span>
                      <strong className="text-charcoal">Demo notice:</strong> this prototype simulates form submission. Your
                      information was not sent to any business.
                    </span>
                  </p>
                  <button type="button" onClick={reset} className="btn-forest mt-8">
                    Submit another request
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  ref={formRef}
                  noValidate
                  onSubmit={onSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-6 sm:p-10"
                  aria-describedby={id('req-note')}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-5">
                    <h3 className="text-[1.75rem] text-forest">Request your free estimate</h3>
                    <p id={id('req-note')} className="text-xs text-moss">
                      <span className="text-turf">*</span> Required
                    </p>
                  </div>

                  {showSummary && errorCount > 0 && (
                    <div role="alert" className="mt-6 flex items-start gap-3 rounded-[3px] border border-red-800/25 bg-red-50 p-4 text-sm text-red-900">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <p>
                        Please fix {errorCount === 1 ? 'the highlighted field' : `the ${errorCount} highlighted fields`} below.
                      </p>
                    </div>
                  )}

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor={id('name')} className="field-label">
                        Full name
                        <Req />
                      </label>
                      <input
                        id={id('name')}
                        name="name"
                        autoComplete="name"
                        className="field-input"
                        value={values.name}
                        onChange={(e) => set('name', e.target.value)}
                        onBlur={() => blur('name')}
                        aria-invalid={!!err('name')}
                        aria-describedby={err('name') ? id('name-err') : undefined}
                        aria-required="true"
                      />
                      <FieldError id={id('name-err')} msg={err('name')} />
                    </div>
                    <div>
                      <label htmlFor={id('phone')} className="field-label">
                        Phone number
                        <Req />
                      </label>
                      <input
                        id={id('phone')}
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel-national"
                        placeholder="(614) 555-0000"
                        className="field-input"
                        value={values.phone}
                        onChange={(e) => set('phone', formatPhone(e.target.value))}
                        onBlur={() => blur('phone')}
                        aria-invalid={!!err('phone')}
                        aria-describedby={err('phone') ? id('phone-err') : undefined}
                        aria-required="true"
                      />
                      <FieldError id={id('phone-err')} msg={err('phone')} />
                    </div>
                    <div>
                      <label htmlFor={id('email')} className="field-label">
                        Email {values.contact === 'Email' ? <Req /> : <span className="font-medium text-moss">(optional)</span>}
                      </label>
                      <input
                        id={id('email')}
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        className="field-input"
                        value={values.email}
                        onChange={(e) => set('email', e.target.value)}
                        onBlur={() => blur('email')}
                        aria-invalid={!!err('email')}
                        aria-describedby={err('email') ? id('email-err') : undefined}
                      />
                      <FieldError id={id('email-err')} msg={err('email')} />
                    </div>
                    <div>
                      <label htmlFor={id('address')} className="field-label">
                        Property address
                        <Req />
                      </label>
                      <input
                        id={id('address')}
                        name="address"
                        autoComplete="street-address"
                        placeholder="Street, city"
                        className="field-input"
                        value={values.address}
                        onChange={(e) => set('address', e.target.value)}
                        onBlur={() => blur('address')}
                        aria-invalid={!!err('address')}
                        aria-describedby={err('address') ? id('address-err') : undefined}
                        aria-required="true"
                      />
                      <FieldError id={id('address-err')} msg={err('address')} />
                    </div>
                  </div>

                  <fieldset className="mt-7" aria-describedby={err('contact') ? id('contact-err') : undefined}>
                    <legend className="field-label">
                      Preferred contact method
                      <Req />
                    </legend>
                    <div className="grid grid-cols-3 gap-2">
                      {formOptions.contactMethods.map((m) => {
                        const Icon = m === 'Call' ? Phone : m === 'Text' ? MessageSquareText : Mail
                        const on = values.contact === m
                        return (
                          <label
                            key={m}
                            className={`relative flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-[3px] border text-sm font-bold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-turf has-[:focus-visible]:ring-offset-2 ${
                              on ? 'border-forest bg-forest text-white' : 'border-line bg-white text-charcoal hover:border-moss/50'
                            }`}
                          >
                            <input
                              type="radio"
                              name="contact"
                              value={m}
                              checked={on}
                              onChange={() => {
                                setTouched((t) => ({ ...t, contact: true }))
                                const next = { ...values, contact: m }
                                setValues(next)
                                setErrors(validate(next))
                              }}
                              className="sr-only"
                            />
                            <Icon className={`h-4 w-4 ${on ? 'text-lime' : 'text-turf'}`} aria-hidden="true" />
                            {m}
                          </label>
                        )
                      })}
                    </div>
                    <FieldError id={id('contact-err')} msg={err('contact')} />
                  </fieldset>

                  <fieldset className="mt-7" aria-describedby={err('services') ? id('services-err') : undefined}>
                    <legend className="field-label">
                      Services needed
                      <Req />
                      <span className="ml-1 font-medium text-moss">— select all that apply</span>
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {formOptions.services.map((s) => {
                        const on = values.services.includes(s)
                        return (
                          <label
                            key={s}
                            className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-turf has-[:focus-visible]:ring-offset-2 ${
                              on ? 'border-forest bg-forest/8 text-forest' : 'border-line bg-white text-charcoal hover:border-moss/50'
                            }`}
                          >
                            <input type="checkbox" name="services" value={s} checked={on} onChange={() => toggleService(s)} className="sr-only" />
                            <span className={`grid h-4.5 w-4.5 place-items-center rounded-[3px] border transition-colors ${on ? 'border-forest bg-forest' : 'border-moss/40'}`} aria-hidden="true">
                              {on && <Check className="h-3 w-3 text-lime" strokeWidth={3} />}
                            </span>
                            {s}
                          </label>
                        )
                      })}
                    </div>
                    <FieldError id={id('services-err')} msg={err('services')} />
                  </fieldset>

                  <fieldset className="mt-7" aria-describedby={err('frequency') ? id('frequency-err') : undefined}>
                    <legend className="field-label">
                      Service frequency
                      <Req />
                    </legend>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {formOptions.frequencies.map((f) => {
                        const on = values.frequency === f
                        return (
                          <label
                            key={f}
                            className={`flex min-h-12 cursor-pointer items-center justify-center rounded-[3px] border px-2 text-center text-sm font-bold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-turf has-[:focus-visible]:ring-offset-2 ${
                              on ? 'border-forest bg-forest text-white' : 'border-line bg-white text-charcoal hover:border-moss/50'
                            }`}
                          >
                            <input
                              type="radio"
                              name="frequency"
                              value={f}
                              checked={on}
                              onChange={() => {
                                setTouched((t) => ({ ...t, frequency: true }))
                                const next = { ...values, frequency: f }
                                setValues(next)
                                setErrors(validate(next))
                              }}
                              className="sr-only"
                            />
                            {f}
                          </label>
                        )
                      })}
                    </div>
                    <FieldError id={id('frequency-err')} msg={err('frequency')} />
                  </fieldset>

                  <div className="mt-7">
                    <label htmlFor={id('details')} className="field-label">
                      Additional details{' '}
                      {values.services.includes('Other') ? <Req /> : <span className="font-medium text-moss">(optional)</span>}
                    </label>
                    <textarea
                      id={id('details')}
                      name="details"
                      rows={4}
                      maxLength={1200}
                      placeholder="Lot size, gate codes, problem areas, timing…"
                      className="field-input resize-y"
                      value={values.details}
                      onChange={(e) => set('details', e.target.value)}
                      onBlur={() => blur('details')}
                      aria-invalid={!!err('details')}
                      aria-describedby={err('details') ? id('details-err') : undefined}
                    />
                    <div className="mt-1 flex justify-between">
                      <FieldError id={id('details-err')} msg={err('details')} />
                      <span className={`ml-auto pt-2 text-xs ${values.details.length > 1000 ? 'text-red-800' : 'text-moss/70'}`}>
                        {values.details.length}/1000
                      </span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <PhotoUpload files={files} setFiles={setFiles} error={fileError} setError={setFileError} />
                  </div>

                  <div className="mt-8 flex flex-col gap-4 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex items-start gap-2 text-xs leading-relaxed text-moss sm:max-w-xs">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-turf" aria-hidden="true" />
                      Demo form — submissions are simulated and not sent anywhere.
                    </p>
                    <button type="submit" disabled={status === 'submitting'} className="btn-forest min-h-14 w-full px-8 disabled:cursor-wait disabled:opacity-80 sm:w-auto">
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending request…
                        </>
                      ) : (
                        'Get my free estimate'
                      )}
                    </button>
                  </div>
                  <p className="sr-only" aria-live="polite">
                    {status === 'submitting' ? 'Submitting your request…' : ''}
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

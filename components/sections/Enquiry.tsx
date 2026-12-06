'use client'

import React, { useState } from 'react'
import { useLanguage } from '@/context/LanguageContext'
import { buildWhatsAppEnquiryUrl } from '@/lib/utils'

type EnquiryField = 'name' | 'phone' | 'email' | 'event' | 'otherEvent' | 'date' | 'guests' | 'location'

function getTodayLocalDate(): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function Enquiry() {
  const { language, t } = useLanguage()

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    event: '',
    otherEvent: '',
    date: '',
    guests: '',
    food: 'Vegetarian',
    location: '',
    notes: '',
    _hp: '',
  })

  const [fieldErrors, setFieldErrors] = useState<Partial<Record<EnquiryField, string>>>({})
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const todayStr = getTodayLocalDate()

  const validateField = (
    field: EnquiryField,
    value: string,
    dataSnapshot: typeof formData
  ): string => {
    const trimmed = value.trim()
    const minLenMsg =
      language === 'ta'
        ? 'குறைந்தது 2 எழுத்துகளை உள்ளிடவும்.'
        : 'Please enter at least 2 characters.'

    switch (field) {
      case 'name':
        if (!trimmed) return t.formErrorName
        if (trimmed.length < 2) return minLenMsg
        return ''
      case 'phone': {
        const cleanDigits = trimmed.replace(/\D/g, '')
        if (
          !trimmed ||
          !/^[+\d\s().-]+$/.test(trimmed) ||
          cleanDigits.length < 10 ||
          cleanDigits.length > 15 ||
          /^(\d)\1+$/.test(cleanDigits)
        ) {
          return t.formErrorPhone
        }
        return ''
      }
      case 'email':
        if (!trimmed) return ''
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
          return t.formErrorEmail
        }
        return ''
      case 'event':
        if (!trimmed) return t.formErrorEvent
        return ''
      case 'otherEvent':
        if (dataSnapshot.event === 'Other' && !trimmed) {
          return t.formErrorOtherEvent
        }
        return ''
      case 'date':
        if (!value || value < getTodayLocalDate()) {
          return t.formErrorDate
        }
        return ''
      case 'guests': {
        const guestNum = Number(trimmed)
        if (
          !trimmed ||
          !Number.isFinite(guestNum) ||
          !Number.isInteger(guestNum) ||
          guestNum < 1
        ) {
          return t.formErrorGuests
        }
        return ''
      }
      case 'location':
        if (!trimmed) return t.formErrorLocation
        if (trimmed.length < 2) return minLenMsg
        return ''
      default:
        return ''
    }
  }

  const handleFieldChange = (field: keyof typeof formData, value: string) => {
    const nextData = { ...formData, [field]: value }
    setFormData(nextData)
    if (errorMsg) setErrorMsg('')
    if (successMsg) setSuccessMsg('')

    if (field === 'event' && value !== 'Other' && fieldErrors.otherEvent) {
      setFieldErrors((prev) => {
        const updated = { ...prev }
        delete updated.otherEvent
        return updated
      })
    }

    const validatedField = field as EnquiryField
    if (fieldErrors[validatedField]) {
      const msg = validateField(validatedField, value, nextData)
      setFieldErrors((prev) => {
        const updated = { ...prev }
        if (msg) {
          updated[validatedField] = msg
        } else {
          delete updated[validatedField]
        }
        return updated
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (submitting) return

    setErrorMsg('')
    setSuccessMsg('')

    const fieldsToValidate: EnquiryField[] = [
      'name',
      'phone',
      'email',
      'event',
      ...(formData.event === 'Other' ? (['otherEvent'] as EnquiryField[]) : []),
      'date',
      'guests',
      'location',
    ]

    const nextErrors: Partial<Record<EnquiryField, string>> = {}
    for (const field of fieldsToValidate) {
      const err = validateField(field, formData[field], formData)
      if (err) {
        nextErrors[field] = err
      }
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors)
      const firstInvalidField = fieldsToValidate.find((f) => nextErrors[f])
      if (firstInvalidField) {
        document.getElementById(firstInvalidField)?.focus()
      }
      return
    }

    setFieldErrors({})
    setSubmitting(true)

    const payload = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim() || undefined,
      event_type: formData.event,
      other_event_type: formData.event === 'Other' ? formData.otherEvent.trim() : undefined,
      guest_count: parseInt(formData.guests, 10),
      event_date: formData.date,
      location: formData.location.trim(),
      special_requests: `Food: ${formData.food}. Notes: ${formData.notes}`.trim(),
      _hp: formData._hp,
    }

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (!res.ok || data.error) {
        setErrorMsg(data.error || 'Failed to submit enquiry. Please try again.')
        return
      }

      // Backup to localStorage
      const existing = JSON.parse(localStorage.getItem('velavan_enquiries') || '[]')
      localStorage.setItem('velavan_enquiries', JSON.stringify([data.data || payload, ...existing]))
      setSuccessMsg(t.formSuccess)
      setFieldErrors({})
      setFormData({
        name: '',
        phone: '',
        email: '',
        event: '',
        otherEvent: '',
        date: '',
        guests: '',
        food: 'Vegetarian',
        location: '',
        notes: '',
        _hp: '',
      })
    } catch (err: any) {
      console.error('[Enquiry] Submission error:', err)
      setErrorMsg('An unexpected error occurred while submitting. Please call or WhatsApp us directly.')
    } finally {
      setSubmitting(false)
    }
  }

  const getWhatsAppUrl = () => {
    return buildWhatsAppEnquiryUrl({
      language,
      name: formData.name,
      event: formData.event,
      otherEvent: formData.otherEvent,
      date: formData.date,
      guests: formData.guests,
      location: formData.location,
    })
  }

  return (
    <section className="section enquiry" id="contact">
      <div className="container enquiry-grid">
        {/* Left: Contact Points & Description */}
        <div className="enquiry-copy reveal-left">
          <div className="eyebrow">
            {t.enquiryEyebrow}
          </div>
          <h2 className="serif">
            {t.enquiryTitle}
          </h2>
          <div className="gold-line"></div>
          <p>{t.enquiryDesc}</p>

          <div className="enquiry-points-grid">
            <div className="contact-point">
              <span className="point-bullet">✦</span>
              <div>
                <b>{t.enquiryPoint1Title}</b>
                <span>{t.enquiryPoint1Desc}</span>
              </div>
            </div>
            <div className="contact-point">
              <span className="point-bullet">✦</span>
              <div>
                <b>{t.enquiryPoint2Title}</b>
                <span>{t.enquiryPoint2Desc}</span>
              </div>
            </div>
            <div className="contact-point">
              <span className="point-bullet">✦</span>
              <div>
                <b>{t.enquiryPoint3Title}</b>
                <span>{t.enquiryPoint3Desc}</span>
              </div>
            </div>
          </div>

          {/* Quick WhatsApp Connect */}
          <div className="enquiry-whatsapp-wrap" style={{ marginTop: '28px' }}>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
              style={{
                background: '#25D366',
                color: '#fff',
                borderColor: '#25D366',
                fontWeight: 600,
                boxShadow: '0 4px 14px rgba(37, 211, 102, 0.3)',
              }}
            >
              💬 {language === 'ta' ? 'வாட்ஸ்அப்பில் உடனடியாக பேச' : 'Chat Directly on WhatsApp'}
            </a>
          </div>
        </div>

        {/* Right: 9-Field Validated Enquiry Form + Conditional Other Field */}
        <form className="form-card reveal-right" id="enquiryForm" onSubmit={handleSubmit} noValidate>
          {/* Anti-spam honeypot (off-screen, inaccessible to humans and assistive tech) */}
          <div
            style={{
              opacity: 0,
              position: 'absolute',
              top: 0,
              left: '-9999px',
              height: 0,
              width: 0,
              zIndex: -1,
              overflow: 'hidden',
            }}
            aria-hidden="true"
          >
            <label htmlFor="website_field">Leave this empty</label>
            <input
              id="website_field"
              name="_hp"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData._hp}
              onChange={(e) => setFormData({ ...formData, _hp: e.target.value })}
            />
          </div>

          <h3>{t.formTitle}</h3>
          <div className="form-grid">
            {/* 1. Customer Name */}
            <div className={`field full${fieldErrors.name ? ' has-error' : ''}`}>
              <label htmlFor="name">{t.formNameLabel}</label>
              <input
                id="name"
                name="name"
                value={formData.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                required
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? 'name-error' : undefined}
                placeholder={t.formNamePlaceholder}
              />
              {fieldErrors.name && (
                <span id="name-error" className="field-error-msg" role="alert">
                  {fieldErrors.name}
                </span>
              )}
            </div>

            {/* 2. Phone Number */}
            <div className={`field${fieldErrors.phone ? ' has-error' : ''}`}>
              <label htmlFor="phone">{t.formPhoneLabel}</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleFieldChange('phone', e.target.value)}
                required
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={fieldErrors.phone ? 'phone-error' : undefined}
                placeholder={t.formPhonePlaceholder}
              />
              {fieldErrors.phone && (
                <span id="phone-error" className="field-error-msg" role="alert">
                  {fieldErrors.phone}
                </span>
              )}
            </div>

            {/* 3. Email Address */}
            <div className={`field${fieldErrors.email ? ' has-error' : ''}`}>
              <label htmlFor="email">{t.formEmailLabel}</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                placeholder={t.formEmailPlaceholder}
              />
              {fieldErrors.email && (
                <span id="email-error" className="field-error-msg" role="alert">
                  {fieldErrors.email}
                </span>
              )}
            </div>

            {/* 4. Event Type */}
            <div className={`field${fieldErrors.event ? ' has-error' : ''}`}>
              <label htmlFor="event">{t.formEventLabel}</label>
              <select
                id="event"
                name="event"
                value={formData.event}
                onChange={(e) => handleFieldChange('event', e.target.value)}
                required
                aria-invalid={Boolean(fieldErrors.event)}
                aria-describedby={fieldErrors.event ? 'event-error' : undefined}
              >
                <option value="">{t.formEventPlaceholder}</option>
                <option value="Wedding">
                  {language === 'ta' ? 'திருமணம் (Wedding)' : 'Wedding'}
                </option>
                <option value="Reception">
                  {language === 'ta' ? 'வரவேற்பு (Reception)' : 'Reception'}
                </option>
                <option value="Muhurtham">
                  {language === 'ta' ? 'முகூர்த்தம் (Muhurtham)' : 'Muhurtham'}
                </option>
                <option value="Engagement">
                  {language === 'ta' ? 'நிச்சயதார்த்தம் (Engagement)' : 'Engagement'}
                </option>
                <option value="Pre-Wedding">
                  {language === 'ta' ? 'சங்கீத் / நலங்கு (Pre-Wedding)' : 'Pre-Wedding'}
                </option>
                <option value="Corporate Event">
                  {language === 'ta' ? 'நிறுவன நிகழ்வு (Corporate Event)' : 'Corporate Event'}
                </option>
                <option value="Birthday Celebration">
                  {language === 'ta' ? 'பிறந்தநாள் / மணிவிழா' : 'Birthday / Milestone'}
                </option>
                <option value="Family Function">
                  {language === 'ta' ? 'குடும்ப விழா (Family Function)' : 'Family Function'}
                </option>
                <option value="Other">
                  {language === 'ta' ? 'மற்ற நிகழ்வு (Other - கீழே குறிப்பிடவும்)' : 'Other (Specify Below)'}
                </option>
              </select>
              {fieldErrors.event && (
                <span id="event-error" className="field-error-msg" role="alert">
                  {fieldErrors.event}
                </span>
              )}
            </div>

            {/* 4B. Conditional Other Event Type Field */}
            {formData.event === 'Other' && (
              <div className={`field full conditional-field${fieldErrors.otherEvent ? ' has-error' : ''}`}>
                <label htmlFor="otherEvent">
                  {t.formOtherEventLabel}
                </label>
                <input
                  id="otherEvent"
                  name="otherEvent"
                  value={formData.otherEvent}
                  onChange={(e) => handleFieldChange('otherEvent', e.target.value)}
                  required
                  aria-invalid={Boolean(fieldErrors.otherEvent)}
                  aria-describedby={fieldErrors.otherEvent ? 'otherEvent-error' : undefined}
                  placeholder={t.formOtherEventPlaceholder}
                  style={{ borderColor: fieldErrors.otherEvent ? undefined : 'var(--gold)', background: '#fff' }}
                  autoFocus
                />
                {fieldErrors.otherEvent && (
                  <span id="otherEvent-error" className="field-error-msg" role="alert">
                    {fieldErrors.otherEvent}
                  </span>
                )}
              </div>
            )}

            {/* 5. Event Date */}
            <div className={`field${fieldErrors.date ? ' has-error' : ''}`}>
              <label htmlFor="date">{t.formDateLabel}</label>
              <input
                id="date"
                name="date"
                type="date"
                min={todayStr}
                value={formData.date}
                onChange={(e) => handleFieldChange('date', e.target.value)}
                required
                aria-invalid={Boolean(fieldErrors.date)}
                aria-describedby={fieldErrors.date ? 'date-error' : undefined}
              />
              {fieldErrors.date && (
                <span id="date-error" className="field-error-msg" role="alert">
                  {fieldErrors.date}
                </span>
              )}
            </div>

            {/* 6. Expected Guests */}
            <div className={`field${fieldErrors.guests ? ' has-error' : ''}`}>
              <label htmlFor="guests">{t.formGuestsLabel}</label>
              <input
                id="guests"
                name="guests"
                type="number"
                min="1"
                step="1"
                value={formData.guests}
                onChange={(e) => handleFieldChange('guests', e.target.value)}
                required
                aria-invalid={Boolean(fieldErrors.guests)}
                aria-describedby={fieldErrors.guests ? 'guests-error' : undefined}
                placeholder={t.formGuestsPlaceholder}
              />
              {fieldErrors.guests && (
                <span id="guests-error" className="field-error-msg" role="alert">
                  {fieldErrors.guests}
                </span>
              )}
            </div>

            {/* 7. Food Preference */}
            <div className="field">
              <label htmlFor="food">{t.formFoodLabel}</label>
              <select
                id="food"
                name="food"
                value={formData.food}
                onChange={(e) => handleFieldChange('food', e.target.value)}
              >
                <option value="Vegetarian">
                  {language === 'ta' ? 'தூய சைவம் (Vegetarian)' : 'Vegetarian'}
                </option>
                <option value="Non-Vegetarian">
                  {language === 'ta' ? 'அசைவம் (Non-Vegetarian)' : 'Non-Vegetarian'}
                </option>
                <option value="Both">
                  {language === 'ta' ? 'இருவகை உணவு (Both)' : 'Both (Veg & Non-Veg)'}
                </option>
              </select>
            </div>

            {/* 8. Event Location / Venue */}
            <div className={`field full${fieldErrors.location ? ' has-error' : ''}`}>
              <label htmlFor="location">{t.formLocationLabel}</label>
              <input
                id="location"
                name="location"
                value={formData.location}
                onChange={(e) => handleFieldChange('location', e.target.value)}
                required
                aria-invalid={Boolean(fieldErrors.location)}
                aria-describedby={fieldErrors.location ? 'location-error' : undefined}
                placeholder={t.formLocationPlaceholder}
              />
              {fieldErrors.location && (
                <span id="location-error" className="field-error-msg" role="alert">
                  {fieldErrors.location}
                </span>
              )}
            </div>

            {/* 9. Additional Requirements */}
            <div className="field full">
              <label htmlFor="notes">{t.formNotesLabel}</label>
              <textarea
                id="notes"
                name="notes"
                rows={3}
                value={formData.notes}
                onChange={(e) => handleFieldChange('notes', e.target.value)}
                placeholder={t.formNotesPlaceholder}
              />
            </div>
          </div>

          <button
            className="btn"
            type="submit"
            disabled={submitting}
            style={{ width: '100%', marginTop: '16px' }}
          >
            {submitting ? t.formSubmitting : t.formSubmitBtn}
          </button>

          {/* Validation Error Message */}
          {errorMsg && (
            <div
              style={{
                marginTop: '14px',
                padding: '10px 14px',
                background: '#fdf2f2',
                color: '#b83b2e',
                border: '1px solid #f8b4b4',
                borderRadius: '4px',
                fontSize: '13px',
              }}
            >
              ⚠️ {errorMsg}
            </div>
          )}

          {/* Success Message */}
          {successMsg && (
            <div
              style={{
                marginTop: '14px',
                padding: '12px 14px',
                background: '#edf7ed',
                color: '#1e4620',
                border: '1px solid #bbf7d0',
                borderRadius: '4px',
                fontSize: '13px',
                lineHeight: '1.5',
              }}
            >
              ✓ {successMsg}
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

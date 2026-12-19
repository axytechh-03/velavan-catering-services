'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { useLanguage } from '@/context/LanguageContext'
import { buildWhatsAppEnquiryUrl } from '@/lib/utils'
import { ArrowUp, Instagram } from 'lucide-react'

const DEFAULT_PHONE_PRIMARY = '+91 97867 88838'
const LEGACY_PHONE_PRIMARY = '+91 90803 09584'
const DEFAULT_EMAIL = 'velavanenterprises1995@gmail.com'
const LEGACY_EMAILS = new Set(['dhineshkumarctpm@gmail.com', 'velavancatering@gmail.com'])

export function Footer() {
  const { language, t } = useLanguage()
  const [showTopBtn, setShowTopBtn] = useState(false)
  const [contactData, setContactData] = useState({
    phonePrimary: DEFAULT_PHONE_PRIMARY,
    email: DEFAULT_EMAIL,
    addressEn: '15/49, Mariamman Kovil Street, Chettipalayam, Coimbatore – 641201',
    addressTa: '15/49, மாரியம்மன் கோவில் வீதி, செட்டிபாளையம், கோயம்புத்தூர் – 641201',
    instagram: 'https://www.instagram.com/velavan_caterers/',
  })

  useEffect(() => {
    async function loadContact() {
      try {
        const res = await fetch('/api/content?section=content')
        if (res.ok) {
          const json = await res.json()
          if (json.success && json.data && json.data.contact) {
            const fetchedPhone = String(json.data.contact.phonePrimary || '').trim()
            const resolvedPhone =
              !fetchedPhone || fetchedPhone === LEGACY_PHONE_PRIMARY
                ? DEFAULT_PHONE_PRIMARY
                : fetchedPhone

            const fetchedEmail = String(json.data.contact.email || '').trim()
            const resolvedEmail =
              !fetchedEmail || LEGACY_EMAILS.has(fetchedEmail.toLowerCase())
                ? DEFAULT_EMAIL
                : fetchedEmail

            setContactData({
              phonePrimary: resolvedPhone,
              email: resolvedEmail,
              addressEn: json.data.contact.addressEn || '15/49, Mariamman Kovil Street, Chettipalayam, Coimbatore – 641201',
              addressTa: json.data.contact.addressTa || '15/49, மாரியம்மன் கோவில் வீதி, செட்டிபாளையம், கோயம்புத்தூர் – 641201',
              instagram: json.data.contact.instagram || 'https://www.instagram.com/velavan_caterers/',
            })
          }
        }
      } catch (e) {
        // Fallback
      }
    }
    loadContact()
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid reveal-up">
          {/* Column 1: Brand & Tagline */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '14px' }}>
              <div
                className="brand-mark"
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  padding: '2px',
                  background: '#ffffff',
                  border: '1.5px solid var(--gold)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Image
                  src="/images/logo/logo.png"
                  alt="Velavan Catering Logo"
                  width={42}
                  height={42}
                  style={{ objectFit: 'contain', width: '100%', height: '100%' }}
                />
              </div>
              <div>
                <div className="footer-brand" style={{ margin: 0, lineHeight: 1.1 }}>VELAVAN</div>
                <div className="footer-sub" style={{ marginTop: '3px' }}>CATERING SERVICES</div>
              </div>
            </div>
            <p>
              {language === 'ta'
                ? 'சிறந்த உணவு, கவனமான திட்டமிடல் மற்றும் மனமார்ந்த விருந்தோம்பல் மூலம் மறக்க முடியாத விழாக்களை உருவாக்குகிறோம்.'
                : 'Creating memorable celebrations through exceptional food, thoughtful planning and heartfelt hospitality.'}
            </p>
          </div>

          {/* Column 2: Explore Navigation Links */}
          <div>
            <h4>{t.footerExplore}</h4>
            <div className="footer-links">
              <a href="#story">{t.navStory}</a>
              <a href="#services">{t.navServices}</a>
              <a href="#clients">{t.navClients}</a>
              <a href="#menu">{t.navMenu}</a>
              <a href="#gallery">{t.navGallery}</a>
              <a href="#contact">{t.navContact}</a>
            </div>
          </div>

          {/* Column 3: Official Contact Details */}
          <div>
            <h4>{t.footerContact}</h4>
            <div className="footer-links">
              <span className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">📞</span>
                <a href={`tel:${contactData.phonePrimary.replace(/\s+/g, '')}`} style={{ color: 'inherit' }}>{contactData.phonePrimary}</a>
              </span>
              <span className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">✉</span>
                <a href={`mailto:${contactData.email}`} style={{ color: 'inherit' }}>{contactData.email}</a>
              </span>
              <span className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">📍</span>
                <span>{language === 'ta' ? contactData.addressTa : contactData.addressEn}</span>
              </span>
              <div style={{ margin: '2px 0' }}>
                <a
                  href={contactData.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Velavan Catering on Instagram (@velavan_caterers)"
                  title="Follow @velavan_caterers on Instagram"
                  className="footer-instagram-link"
                  data-handle="@velavan_caterers"
                >
                  <span className="footer-social-btn">
                    <Instagram size={18} />
                  </span>
                  <span className="footer-instagram-handle">@velavan_caterers</span>
                </a>
              </div>
              <a
                href="#contact"
                style={{ color: 'var(--gold2)', fontWeight: 700, marginTop: '6px' }}
              >
                {language === 'ta' ? 'விசாரிக்க →' : 'Make an Enquiry →'}
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom Line with Back-To-Top Link */}
        <div className="footer-bottom reveal-up" style={{ transitionDelay: '0.1s' }}>
          <span>
            © {new Date().getFullYear()} {t.footerRights}
          </span>
          <button
            type="button"
            className="footer-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <span>{language === 'ta' ? 'மேலே செல்க' : 'Back to Top'}</span>
            <ArrowUp size={14} />
          </button>
          <span>{t.footerAgency}</span>
        </div>
      </div>

      {/* Floating WhatsApp Button (positioned cleanly above Back to Top) */}
      <a
        href={buildWhatsAppEnquiryUrl({ language })}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp-btn"
        aria-label={language === 'ta' ? 'வாட்ஸ்அப்பில் தொடர்பு கொள்ள' : 'Chat on WhatsApp'}
        title={language === 'ta' ? 'வாட்ஸ்அப்பில் தொடர்பு கொள்ள' : 'Chat on WhatsApp'}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" width="22" height="22" fill="currentColor">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.81 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.2-1.18-1.57-1.18-2.99 0-1.43.75-2.13 1.01-2.42.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.82 2.02.89 2.17.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.3.38-.43.51-.15.15-.3.31-.13.6.17.29.76 1.26 1.63 2.04 1.12 1 2.07 1.31 2.36 1.46.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.15.26.1 1.68.79 1.97.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
        </svg>
      </a>

      {/* Floating Back to Top Button */}
      <button
        type="button"
        className={`floating-top-btn ${showTopBtn ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <ArrowUp size={18} />
      </button>
    </footer>
  )
}

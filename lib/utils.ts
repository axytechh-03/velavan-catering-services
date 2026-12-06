import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const WHATSAPP_NUMBER = '919786788838'

export interface WhatsAppEnquiryParams {
  language: 'en' | 'ta'
  name?: string
  event?: string
  otherEvent?: string
  date?: string
  guests?: string
  location?: string
}

export function buildWhatsAppEnquiryUrl({
  language,
  name,
  event,
  otherEvent,
  date,
  guests,
  location,
}: WhatsAppEnquiryParams): string {
  const eventName = event === 'Other' ? (otherEvent || 'Event') : (event || 'Celebration')
  const msg =
    language === 'ta'
      ? `வணக்கம் வேலவன் கேட்டரிங்,\n\nஎனது இல்ல விசேஷத்திற்கு கேட்டரிங் மெனு மற்றும் கட்டண விவரங்கள் தேவைப்படுகின்றன:\n\n• பெயர்: ${name || '-'}\n• விசேஷம்: ${eventName}\n• தேதி: ${date || '-'}\n• விருந்தினர் எண்ணிக்கை: ${guests || '-'}\n• இடம்: ${location || '-'}\n\nநன்றி!`
      : `Hello Velavan Catering,\n\nI would like to inquire about catering services for our upcoming event:\n\n• Name: ${name || '-'}\n• Event: ${eventName}\n• Date: ${date || '-'}\n• Expected Guests: ${guests || '-'}\n• Location: ${location || '-'}\n\nPlease share suitable menu proposals. Thank you!`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`
}

let isScrollingActive = false

export function smoothScrollTo(targetIdOrHref: string, customOffset?: number) {
  if (typeof window === 'undefined') return
  const id = targetIdOrHref.replace(/^#/, '')
  const element = document.getElementById(id)
  if (!element) return

  if (isScrollingActive) return
  isScrollingActive = true

  const header = document.querySelector('.header')
  const headerHeight = header ? header.getBoundingClientRect().height : 82
  const offset = customOffset ?? (headerHeight + 16)

  const elementTop = element.getBoundingClientRect().top
  const targetY = elementTop + window.pageYOffset - offset

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  window.scrollTo({
    top: targetY,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  })

  try {
    if (window.history && window.history.pushState) {
      window.history.pushState(null, '', `#${id}`)
    }
  } catch {}

  setTimeout(() => {
    isScrollingActive = false
  }, 600)
}


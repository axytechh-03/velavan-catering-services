import { Hero } from '@/components/sections/Hero'
import { PromiseStrip } from '@/components/sections/PromiseStrip'
import { Story } from '@/components/sections/Story'
import { Tribute } from '@/components/sections/Tribute'
import { Values } from '@/components/sections/Values'
import { Services } from '@/components/sections/Services'
import { Clients } from '@/components/sections/Clients'
import { MenuSection } from '@/components/sections/MenuSection'
import { Gallery } from '@/components/sections/Gallery'
import { Enquiry } from '@/components/sections/Enquiry'
import { Registrations } from '@/components/sections/Registrations'
import { getServicesDataAsync, type ServiceRecord } from '@/lib/cms-store'
import { isSupabaseServerConfigured } from '@/lib/supabase-server'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  let initialServices: ServiceRecord[] | undefined

  if (isSupabaseServerConfigured) {
    try {
      const services = await getServicesDataAsync()
      initialServices = services.filter((s) => s.active)
    } catch (err) {
      console.error('[HomePage] Failed to load initial services:', err)
    }
  }

  return (
    <main>
      <Hero />
      <PromiseStrip />
      <Story />
      <Tribute />
      <Values />
      <Services initialServices={initialServices} />
      <Clients />
      <MenuSection />
      <Gallery />
      <Enquiry />
      <Registrations />
    </main>
  )
}

import { client } from '@/sanity/lib/client'
import { urlForImage } from '@/sanity/lib/image'
import OrganizasyonClient from './client'

export const revalidate = 60

export default async function Organizasyon() {
  const query = `*[_type == "siteSettings"][0] {
    organizationChart
  }`
  
  const settings = await client.fetch(query)
  const chartUrl = settings?.organizationChart ? urlForImage(settings.organizationChart)?.url() : null
  
  return (
    <div className="bg-white min-h-screen">
      <OrganizasyonClient initialChartUrl={chartUrl} />
    </div>
  )
}

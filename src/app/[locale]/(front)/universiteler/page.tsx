import { client } from '@/sanity/lib/client'
import { urlForImage } from '@/sanity/lib/image'
import UniversitelerClient from './client'

// Opt out of caching for development, or set revalidate time
export const revalidate = 60

export default async function Universiteler() {
  // Fetch universities from Sanity
  const universitiesQuery = `*[_type == "university"] | order(_createdAt asc) {
    _id,
    name,
    logo
  }`
  
  const rawUniversities = await client.fetch(universitiesQuery)
  
  // Process logos
  const universities = rawUniversities.map((uni: any) => {
    return {
      ...uni,
      logoUrl: uni.logo ? urlForImage(uni.logo)?.url() : null
    }
  })

  return (
    <div className="bg-white min-h-screen">
      <UniversitelerClient universities={universities} />
    </div>
  )
}

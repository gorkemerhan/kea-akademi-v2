import { client } from '@/sanity/lib/client'
import HomeClient from './HomeClient'

export const revalidate = 60

export default async function Home() {
  // Fetch stats from Sanity
  const statsQuery = `*[_type == "stat"] | order(_createdAt asc) {
    title,
    value,
    suffix
  }`

  const stats = await client.fetch(statsQuery)

  return (
    <HomeClient stats={stats} />
  )
}

import { client } from '@/sanity/lib/client'
import { urlForImage } from '@/sanity/lib/image'
import EgitimlerClient from './client'

export const revalidate = 60

export default async function Egitimler() {
  // Fetch only courses from Sanity
  const coursesQuery = `*[_type == "course"] | order(order asc) {
    title,
    content,
    mainImage,
    order
  }`

  const rawCourses = await client.fetch(coursesQuery)

  // Process images
  const courses = rawCourses.map((course: any) => ({
    ...course,
    imageUrl: course.mainImage ? urlForImage(course.mainImage)?.url() : null
  }))

  return (
    <EgitimlerClient courses={courses} />
  )
}

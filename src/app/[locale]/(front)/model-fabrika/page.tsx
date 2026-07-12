import ModelFabrikaClient from './client'

export const revalidate = 60

export default function ModelFabrikaPage() {
  return (
    <div className="bg-white min-h-screen">
      <ModelFabrikaClient />
    </div>
  )
}

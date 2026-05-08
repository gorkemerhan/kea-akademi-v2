export const metadata = {
  title: 'KEA Akademi Yönetim Paneli',
  description: 'Sanity CMS Studio',
}

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}

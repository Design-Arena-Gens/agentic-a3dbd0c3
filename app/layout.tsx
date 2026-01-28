import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nike Shoes - Official Store',
  description: 'Shop the latest Nike shoes collection',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

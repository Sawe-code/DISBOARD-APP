import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'EduBoard - Collaborative Learning Platform',
  description: 'Where minds connect and create through collaborative learning',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="min-h-screen bg-gray-50">
        {children}
      </body>
    </html>
  )
}

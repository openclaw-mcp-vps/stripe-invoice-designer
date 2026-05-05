import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Invoice Designer — Custom Branded Invoices',
  description: 'Drag-drop invoice designer with custom branding, multi-language support, and automatic PDF generation for Stripe payments.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0fc04874-166e-477e-b77e-9aaf9ba258af"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}

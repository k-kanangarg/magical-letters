import './globals.css'

export const metadata = {
  title: 'Magical Letters ✨',
  description: 'Send sparkly, decorated letters to your friends!',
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
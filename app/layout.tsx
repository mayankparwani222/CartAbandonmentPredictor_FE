import "./globals.css"

export const metadata = {
  title: "Cart Abandonment AI",
  description: "ML system predicting customer drop-off"
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  )
}
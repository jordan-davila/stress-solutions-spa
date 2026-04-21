import '../styles/globals.css'
import 'lenis/dist/lenis.css'
import { LenisProvider } from '@components/providers'
import { fontDisplay, fontSans, fontSerif, siteMetadata } from './config'

export const metadata = siteMetadata

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontSans.variable} ${fontSerif.variable}`}
    >
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  )
}

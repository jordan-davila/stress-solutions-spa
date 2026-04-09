import { Header } from '@blocks/header'
import { Footer } from '@blocks/footer'

export default function ContentLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  )
}

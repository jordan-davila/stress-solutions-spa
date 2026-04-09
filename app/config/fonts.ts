import { Federo, Funnel_Sans, Libre_Caslon_Text } from 'next/font/google'

export const fontDisplay = Federo({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
})

export const fontSans = Funnel_Sans({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-sans',
  display: 'swap',
})

export const fontSerif = Libre_Caslon_Text({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
})

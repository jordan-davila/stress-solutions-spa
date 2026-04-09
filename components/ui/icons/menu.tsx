import { SVGProps } from 'react'

export const MenuIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    {...props}
  >
    <line x1="0.5" y1="7" x2="19.5" y2="7" stroke="currentColor" strokeLinecap="round" />
    <line x1="0.5" y1="15" x2="19.5" y2="15" stroke="currentColor" strokeLinecap="round" />
  </svg>
)

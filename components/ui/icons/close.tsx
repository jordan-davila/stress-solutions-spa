import { SVGProps } from 'react'

export const CloseIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    {...props}
  >
    <g transform="translate(4, 4)">
      <path
        d="M0.455 0.454L4.222 4.220C5.391 5.390 5.393 7.286 4.227 8.458L0.455 12.248"
        stroke="currentColor"
        strokeWidth="1.284"
      />
    </g>
    <g transform="translate(17.6, 4) scale(-1, 1)">
      <path
        d="M0.455 0.454L4.222 4.220C5.391 5.390 5.393 7.286 4.227 8.458L0.455 12.248"
        stroke="currentColor"
        strokeWidth="1.284"
      />
    </g>
  </svg>
)

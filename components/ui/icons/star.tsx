import { SVGProps } from 'react'

export const Star = (props: SVGProps<SVGSVGElement>) => (
  <svg
    height="100%"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M12.0128 0L13.8001 6.49909L19.0662 2.2918L16.6921 8.60024L23.4254 8.2918L17.7968 12L23.4254 15.7082L16.6921 15.3997L19.0662 21.7082L13.8001 17.5009L12.0128 24L10.2254 17.5009L4.95935 21.7082L7.33342 15.3997L0.600098 15.7082L6.22878 12L0.600098 8.2918L7.33342 8.60024L4.95935 2.2918L10.2254 6.49909L12.0128 0Z"
      fill="currentColor"
    />
  </svg>
)

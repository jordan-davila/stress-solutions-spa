import { SVGProps } from 'react'

export const Play = (props: SVGProps<SVGSVGElement>) => (
  <svg
    width="61"
    height="63"
    fill="none"
    viewBox="0 0 61 63"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g filter="url(#play-shadow)">
      <circle
        cx="30.5"
        cy="30.5"
        r="27.5"
        fill="white"
        fillOpacity="0.75"
        shapeRendering="crispEdges"
      />
    </g>
    <circle cx="30.5" cy="30.5" r="27" stroke="white" />
    <path
      d="M43.5955 30.1726L23.4615 41.7969L23.4615 18.5483L43.5955 30.1726Z"
      fill="currentColor"
    />
    <defs>
      <filter
        id="play-shadow"
        x="0.857143"
        y="0.857143"
        width="59.2857"
        height="61.4286"
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          type="matrix"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          result="hardAlpha"
        />
        <feOffset dy="2.14286" />
        <feGaussianBlur stdDeviation="1.07143" />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
        <feBlend mode="normal" in2="BackgroundImageFix" result="effect1" />
        <feBlend mode="normal" in="SourceGraphic" in2="effect1" result="shape" />
        <feGaussianBlur stdDeviation="1.07143" result="effect2" />
      </filter>
    </defs>
  </svg>
)

import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 50"
      width="140"
      height="40"
      {...props}
    >
      <defs>
        <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))' }} />
          <stop offset="100%" style={{ stopColor: 'hsl(var(--accent))' }} />
        </linearGradient>
      </defs>
      <text
        x="5"
        y="35"
        fontFamily="'PT Sans', sans-serif"
        fontSize="30"
        fontWeight="bold"
        fill="url(#logo-gradient)"
      >
        DigiHealth
      </text>
      <path
        d="M 155 15 L 155 35 L 145 35 L 145 25 L 165 25 L 165 15 Z"
        fill="hsl(var(--primary))"
      />
      <path
        d="M 170 15 L 180 15 L 180 35 L 170 35 Z"
        fill="hsl(var(--accent))"
      />
    </svg>
  );
}

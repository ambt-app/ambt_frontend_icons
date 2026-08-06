import { type SVGProps, useId } from 'react';

interface SVGRProps {
  title?: string;
  titleId?: string;
}
const GlowIcon = ({ title, titleId, ...props }: SVGProps<SVGSVGElement> & SVGRProps) => {
  const uid = useId().replaceAll(':', '');
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={800}
      height={800}
      fill="none"
      viewBox="0 0 800 800"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      aria-labelledby={titleId}
      {...props}
    >
      {title ? <title id={titleId}>{title}</title> : null}
      <g filter={`url(#${uid}-glow-icon_svg__a)`}>
        <circle cx={400} cy={400} r={300} fill={`url(#${uid}-glow-icon_svg__b)`} />
      </g>
      <defs>
        <radialGradient
          id={`${uid}-glow-icon_svg__b`}
          cx={0}
          cy={0}
          r={1}
          gradientTransform="matrix(600 0 0 600 400 400)"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="var(--accent)" stopOpacity={0.08} />
          <stop offset={1} stopColor="var(--accent)" stopOpacity={0} />
        </radialGradient>
        <filter
          id={`${uid}-glow-icon_svg__a`}
          width={800}
          height={800}
          x={0}
          y={0}
          colorInterpolationFilters="sRGB"
          filterUnits="userSpaceOnUse"
        >
          <feFlood floodOpacity={0} result="BackgroundImageFix" />
          <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur result="effect1_foregroundBlur" stdDeviation={50} />
        </filter>
      </defs>
    </svg>
  );
};
export default GlowIcon;

import type { SVGProps } from 'react';

interface SVGRProps {
  title?: string;
  titleId?: string;
}
const BoardIcon = ({ title, titleId, ...props }: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    fill="none"
    viewBox="0 0 24 24"
    aria-hidden={title ? undefined : true}
    role={title ? 'img' : undefined}
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <rect
      width={17.5}
      height={15.5}
      x={3.25}
      y={4.25}
      stroke="currentColor"
      strokeWidth={1.5}
      rx={1.75}
    />
    <path stroke="currentColor" strokeWidth={1.5} d="M9 4.25v15.5m6-15.5v15.5" />
  </svg>
);
export default BoardIcon;

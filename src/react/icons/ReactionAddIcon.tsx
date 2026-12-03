import type { SVGProps } from 'react';

interface SVGRProps {
  title?: string;
  titleId?: string;
}
const ReactionAddIcon = ({ title, titleId, ...props }: SVGProps<SVGSVGElement> & SVGRProps) => (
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
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth={1.5}
      d="M20.5 12.5a8.5 8.5 0 1 1-9-8.98"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth={1.5}
      d="M8.75 14.5c.75 1.1 1.85 1.75 3.25 1.75s2.5-.65 3.25-1.75"
    />
    <circle cx={9} cy={10} r={1.1} fill="currentColor" />
    <circle cx={15} cy={10} r={1.1} fill="currentColor" />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth={1.5}
      d="M19 2.75v5.5M16.25 5.5h5.5"
    />
  </svg>
);
export default ReactionAddIcon;

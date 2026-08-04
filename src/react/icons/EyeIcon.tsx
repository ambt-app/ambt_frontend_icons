import type { SVGProps } from 'react';

interface SVGRProps {
  title?: string;
  titleId?: string;
}
const EyeIcon = ({ title, titleId, ...props }: SVGProps<SVGSVGElement> & SVGRProps) => (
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
      strokeWidth={2}
      d="M12 7c2.493 0 4.704.634 6.258 1.605 1.57.98 2.342 2.207 2.342 3.395s-.773 2.414-2.342 3.395C16.704 16.366 14.493 17 12 17c-2.494 0-4.704-.634-6.258-1.605C4.173 14.414 3.4 13.188 3.4 12s.773-2.414 2.342-3.395C7.296 7.634 9.506 7 12 7Z"
    />
    <circle cx={12} cy={12} r={3.6} fill="currentColor" />
  </svg>
);
export default EyeIcon;

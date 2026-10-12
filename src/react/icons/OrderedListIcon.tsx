import type { SVGProps } from 'react';

interface SVGRProps {
  title?: string;
  titleId?: string;
}
const OrderedListIcon = ({ title, titleId, ...props }: SVGProps<SVGSVGElement> & SVGRProps) => (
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
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M10 6.5h10M10 12h10m-10 5.5h10M4 5.2l1.2-.7v4.2m-1.6 5.9c.3-.6.8-.9 1.4-.9.7 0 1.2.4 1.2 1 0 1-2.6 1.7-2.6 3.5h2.7"
    />
  </svg>
);
export default OrderedListIcon;

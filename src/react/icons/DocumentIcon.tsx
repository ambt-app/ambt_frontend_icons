import type { SVGProps } from 'react';

interface SVGRProps {
  title?: string;
  titleId?: string;
}
const DocumentIcon = ({ title, titleId, ...props }: SVGProps<SVGSVGElement> & SVGRProps) => (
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
      width={14.5}
      height={18.5}
      x={4.75}
      y={2.75}
      stroke="currentColor"
      strokeWidth={1.5}
      rx={1.25}
    />
    <rect width={9} height={1.2} x={7.5} y={7} fill="currentColor" rx={0.6} />
    <rect width={9} height={1.2} x={7.5} y={11} fill="currentColor" rx={0.6} />
    <rect width={9} height={1.2} x={7.5} y={15} fill="currentColor" rx={0.6} />
  </svg>
);
export default DocumentIcon;

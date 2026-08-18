import type { SVGProps } from 'react';

interface SVGRProps {
  title?: string;
  titleId?: string;
}
const TrackerServiceIcon = ({ title, titleId, ...props }: SVGProps<SVGSVGElement> & SVGRProps) => (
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
    <g fill="currentColor">
      <path d="M12 18.25H5l3.5-6.125zm7 0h-7l3.5-6.125zm-3.5-6.125h-7L12 6zM9.5.5h5a1 1 0 0 1 1 1V3a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V1.5a1 1 0 0 1 1-1" />
      <path
        fillRule="evenodd"
        d="M2.223 2.5C1.297 2.5.5 3.217.5 4.158v17.684c0 .94.797 1.658 1.723 1.658h19.554c.926 0 1.723-.718 1.723-1.658V4.158c0-.94-.797-1.658-1.723-1.658zm0 1c-.425 0-.723.32-.723.658v17.684c0 .338.298.658.723.658h19.554c.425 0 .723-.32.723-.658V4.158c0-.338-.298-.658-.723-.658z"
        clipRule="evenodd"
      />
    </g>
  </svg>
);
export default TrackerServiceIcon;

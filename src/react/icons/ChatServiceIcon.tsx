import type { SVGProps } from 'react';

interface SVGRProps {
  title?: string;
  titleId?: string;
}
const ChatServiceIcon = ({ title, titleId, ...props }: SVGProps<SVGSVGElement> & SVGRProps) => (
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
      <path d="M12 15.25H5l3.5-6.125zm7 0h-7l3.5-6.125zm-3.5-6.125h-7L12 3z" />
      <path
        fillRule="evenodd"
        d="M21.777.5c.926 0 1.723.717 1.723 1.658v13.895c0 .94-.797 1.658-1.723 1.658h-7.492l-5.787 5.482a1.13 1.13 0 0 1-.775.307c-.588 0-1.112-.458-1.112-1.08v-4.71H2.223C1.297 17.71.5 16.995.5 16.054V2.158C.5 1.218 1.297.5 2.223.5zm-19.554 1c-.425 0-.723.32-.723.658v13.895c0 .338.298.658.723.658H7.11a.5.5 0 0 1 .5.5v5.21q-.002.02.023.047c.019.017.05.032.089.032a.13.13 0 0 0 .088-.032l5.931-5.62.075-.059a.5.5 0 0 1 .27-.078h7.69c.425 0 .723-.32.723-.658V2.158c0-.338-.298-.658-.723-.658z"
        clipRule="evenodd"
      />
    </g>
  </svg>
);
export default ChatServiceIcon;

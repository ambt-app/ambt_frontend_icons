import type { SVGProps } from 'react';

interface SVGRProps {
  title?: string;
  titleId?: string;
}
const QrCodeIcon = ({ title, titleId, ...props }: SVGProps<SVGSVGElement> & SVGRProps) => (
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
    <path fill="currentColor" d="M7.455 19.273H4.727v-2.727h2.728z" />
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M6.545 13.818h1.819V12h1.818v10H2v-8.182h2.727V12h1.818zm-2.727 6.364h4.546v-4.546H3.818z"
      clipRule="evenodd"
    />
    <path
      fill="currentColor"
      d="M16.546 22h-2.728v-2.727h2.728zM22 22h-2.727v-2.727H22zm-2.727-2.727h-2.727v-2.727h2.727zm-2.727-2.727h-2.728v-2.728h2.728zm5.454 0h-2.727v-2.728H22zm-8.182-2.728H12V12h1.818zM7.455 7.455H4.727V4.727h2.728z"
    />
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M10.182 10.182H2V2h8.182zM3.818 8.364h4.546V3.818H3.818z"
      clipRule="evenodd"
    />
    <path fill="currentColor" d="M19.273 7.455h-2.727V4.727h2.727z" />
    <path
      fill="currentColor"
      fillRule="evenodd"
      d="M22 10.182H12V8.364h1.818V6.545H12V4.727h1.818V2H22zm-6.364-1.818h4.546V3.818h-4.546z"
      clipRule="evenodd"
    />
  </svg>
);
export default QrCodeIcon;

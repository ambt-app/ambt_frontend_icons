import { type SVGProps, useId } from 'react';

interface SVGRProps {
  title?: string;
  titleId?: string;
}
const GoogleIcon = ({ title, titleId, ...props }: SVGProps<SVGSVGElement> & SVGRProps) => {
  const uid = useId().replaceAll(':', '');
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={18}
      height={18}
      fill="none"
      viewBox="0 0 18 18"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      aria-labelledby={titleId}
      {...props}
    >
      {title ? <title id={titleId}>{title}</title> : null}
      <g clipPath={`url(#${uid}-google-icon_svg__a)`}>
        <path
          fill="#4285F4"
          d="M17.64 9.207c0-.612-.054-1.224-.153-1.809H9v3.42h4.842a4.1 4.1 0 0 1-1.8 2.7v2.25h2.916c1.701-1.566 2.682-3.87 2.682-6.561"
        />
        <path
          fill="#34A853"
          d="M9 18c2.43 0 4.464-.81 5.958-2.178l-2.916-2.25c-.81.54-1.836.855-3.042.855-2.34 0-4.32-1.584-5.022-3.708H.963v2.322A8.96 8.96 0 0 0 9 18"
        />
        <path
          fill="#FBBC05"
          d="M3.978 10.719a5.4 5.4 0 0 1 0-3.438V4.959H.963A9 9 0 0 0 0 9c0 1.449.351 2.826.963 4.041z"
        />
        <path
          fill="#EA4335"
          d="M9 3.564c1.323 0 2.502.45 3.429 1.35l2.574-2.574C13.464.891 11.43 0 9 0A8.96 8.96 0 0 0 .963 4.959l3.015 2.322C4.68 5.148 6.66 3.564 9 3.564"
        />
      </g>
      <defs>
        <clipPath id={`${uid}-google-icon_svg__a`}>
          <path fill="#fff" d="M0 0h18v18H0z" />
        </clipPath>
      </defs>
    </svg>
  );
};
export default GoogleIcon;

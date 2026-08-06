import { type SVGProps, useId } from 'react';

interface SVGRProps {
  title?: string;
  titleId?: string;
}
const GithubIcon = ({ title, titleId, ...props }: SVGProps<SVGSVGElement> & SVGRProps) => {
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
      <g clipPath={`url(#${uid}-github-icon_svg__a)`}>
        <path
          fill="#fff"
          fillRule="evenodd"
          d="M9 0a9.003 9.003 0 0 0-2.845 17.541c.45.083.614-.195.614-.434 0-.213-.008-.78-.012-1.53-2.504.543-3.032-1.206-3.032-1.206-.409-1.04-.999-1.316-.999-1.316-.817-.559.062-.548.062-.548.903.063 1.378.927 1.378.927.803 1.376 2.107.979 2.62.748.082-.581.314-.977.572-1.203-1.998-.228-4.1-1-4.1-4.449 0-.982.351-1.785.926-2.414-.093-.228-.401-1.143.088-2.383 0 0 .756-.241 2.475.924A8.6 8.6 0 0 1 9 4.352a8.6 8.6 0 0 1 2.254.303c1.718-1.165 2.472-.924 2.472-.924.491 1.24.183 2.155.09 2.383.576.629.925 1.433.925 2.414 0 3.458-2.105 4.219-4.11 4.442.324.278.61.827.61 1.667 0 1.202-.01 2.173-.01 2.468 0 .24.162.52.62.432A9 9 0 0 0 18 9a9 9 0 0 0-9-9"
          clipRule="evenodd"
        />
      </g>
      <defs>
        <clipPath id={`${uid}-github-icon_svg__a`}>
          <path fill="#fff" d="M0 0h18v18H0z" />
        </clipPath>
      </defs>
    </svg>
  );
};
export default GithubIcon;

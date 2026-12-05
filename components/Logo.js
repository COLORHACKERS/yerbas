import { LOGO_SVG } from './logoSvg';
export default function Logo({ color = '#F4EFE7', className = '' }) {
  return <span className={`yb-logo ${className}`} style={{ color }} dangerouslySetInnerHTML={{ __html: LOGO_SVG }} />;
}

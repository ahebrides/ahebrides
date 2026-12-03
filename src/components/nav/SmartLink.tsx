import { forwardRef } from "react";
import { Link } from "react-router-dom";

/** Router link for internal routes, plain anchor for mailto and external URLs. */
const SmartLink = forwardRef<
  HTMLAnchorElement,
  { href: string; children: React.ReactNode } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">
>(({ href, children, ...rest }, ref) =>
  /^(mailto:|https?:)/.test(href) ? (
    <a ref={ref} href={href} {...rest}>
      {children}
    </a>
  ) : (
    <Link ref={ref} to={href} {...rest}>
      {children}
    </Link>
  )
);
SmartLink.displayName = "SmartLink";

export default SmartLink;

import { Link } from "react-router-dom";
import { enquiryHref, type EnquiryInterest } from "@/data/portfolio";

/** Understated text link into the enquiry form, carrying the area of interest. */
export const EnquiryLink = ({
  interest = "general",
  children,
  className = "",
}: {
  interest?: EnquiryInterest;
  children: React.ReactNode;
  className?: string;
}) => (
  <Link
    to={enquiryHref(interest)}
    className={`text-accent text-sm tracking-widest uppercase hover:text-accent/80 transition-colors ${className}`}
  >
    {children}
  </Link>
);

/** Primary button style used across the site ("START A PROJECT"). */
export const PrimaryCta = ({
  to,
  children,
}: {
  to: string;
  children: React.ReactNode;
}) => (
  <Link
    to={to}
    className="inline-block bg-primary text-primary-foreground px-10 md:px-12 py-5 text-sm tracking-widest font-medium hover:bg-primary/90 transition-colors"
  >
    {children}
  </Link>
);

/** Secondary outlined button. */
export const SecondaryCta = ({
  to,
  children,
}: {
  to: string;
  children: React.ReactNode;
}) => (
  <Link
    to={to}
    className="inline-block border border-foreground/40 text-foreground px-10 md:px-12 py-5 text-sm tracking-widest font-medium hover:border-foreground transition-colors"
  >
    {children}
  </Link>
);

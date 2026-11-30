import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import FooterSection from "@/components/FooterSection";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="bg-background text-foreground min-h-screen flex flex-col justify-between">
      <main className="flex flex-1 items-center justify-center px-6 py-24">
        <div className="text-center max-w-md">
          <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-4">
            Error 404
          </p>
          <h1 className="heading-display text-5xl md:text-7xl mb-6">
            NOT FOUND.
          </h1>
          <p className="text-foreground/70 font-light mb-10 leading-relaxed">
            The page you requested does not exist on A.HEBRIDES.
          </p>
          <Link
            to="/"
            className="inline-block bg-primary text-primary-foreground px-8 py-4 text-xs tracking-widest uppercase font-medium hover:bg-primary/90 transition-colors"
          >
            Return to Home
          </Link>
        </div>
      </main>
      <FooterSection />
    </div>
  );
};

export default NotFound;

import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import SplitReveal from "@/components/motion/SplitReveal";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <section className="shell flex min-h-[100svh] flex-col justify-center pt-24">
      <span className="label mb-6">Error — {location.pathname}</span>
      <SplitReveal as="h1" mode="chars" className="display text-[34vw] text-foreground md:text-[24vw]">
        4<span className="serif italic text-primary">0</span>4
      </SplitReveal>
      <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <p className="text-xl text-foreground/70">Oops! Page not found</p>
        <Link
          to="/"
          className="group inline-flex h-12 w-fit items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-x-1" />
          Return to Home
        </Link>
      </div>
    </section>
  );
};

export default NotFound;

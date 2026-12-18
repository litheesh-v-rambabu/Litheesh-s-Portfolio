import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { useCommandPalette } from "../components/ui/CommandPalette";
import { IconArrowRight, IconSearch } from "../components/ui/Icons";

const NotFoundPage = () => {
  const { open } = useCommandPalette();
  return (
    <>
      <SEO
        title="404 — Page Not Found | Litheesh Velakaturi Portfolio"
        description="The page you were looking for could not be found. Head back to Litheesh Velakaturi's portfolio homepage."
        canonical="https://litheesh.dev/404"
        robots="noindex, follow"
      />
      <section className="container-x flex min-h-[80vh] flex-col items-center justify-center pt-32 text-center">
        <p className="font-display text-[120px] font-bold leading-none gradient-text sm:text-[180px]">404</p>
        <h1 className="mt-4 font-display text-[28px] font-semibold text-white">This page drifted off into space.</h1>
        <p className="mt-3 max-w-md text-secondary">The link may be old, or the page has moved. Try searching, or head home.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary h-12 px-6">
            Back home <IconArrowRight width={16} height={16} />
          </Link>
          <button onClick={open} className="btn-ghost h-12 px-6">
            <IconSearch width={16} height={16} /> Search the site
          </button>
        </div>
      </section>
    </>
  );
};

export default NotFoundPage;

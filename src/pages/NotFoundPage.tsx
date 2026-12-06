import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SectionLabel } from '../components/EditorialPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta(
    'Page Not Found — BioPaatra Products',
    'The page you requested could not be found on BioPaatra Products.'
  );

  return (
    <section className="py-24 md:py-36 bg-[#F4F1E8] text-[#20231D]">
      <div className="mx-auto max-w-[1240px] px-6 md:px-10">
        <div className="max-w-xl space-y-5">
          <SectionLabel>404</SectionLabel>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-tight text-[#20231D]">
            We couldn’t find{' '}
            <span className="font-editorial italic font-normal text-[#294B37]">that page.</span>
          </h1>
          <p className="text-base leading-relaxed text-[#20231D]/74">
            The address you followed does not match a current page on BioPaatra Products. Return to
            the home page or browse our four lidded food packaging formats directly.
          </p>
          <div className="pt-3 flex flex-wrap items-center gap-3.5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#294B37] px-6 py-3 text-sm font-medium text-[#F4F1E8] hover:bg-[#1E3829] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to home</span>
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full border border-[#20231D]/20 px-6 py-3 text-sm font-medium text-[#20231D] hover:border-[#294B37] hover:text-[#294B37] transition-colors"
            >
              <span>Browse products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

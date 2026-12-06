import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Mail, Phone, RotateCcw } from 'lucide-react';
import { SITE_BRAND } from '../data/siteData';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class AppErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Intentionally omit stack traces or sensitive details from user-visible UI
  }

  private handleReload = () => {
    this.setState({ hasError: false });
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F4F1E8] text-[#20231D] flex items-center justify-center px-6 py-16">
          <div className="max-w-lg w-full rounded-3xl border border-[#20231D]/12 bg-[#FAF8F3] p-8 sm:p-10 space-y-6 text-center shadow-[0_20px_50px_-34px_rgba(32,35,29,0.2)]">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#5B6B55]">
              {SITE_BRAND.name}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#20231D]">
              Something interrupted this page
            </h1>
            <p className="text-sm leading-relaxed text-[#20231D]/72">
              Please return to the homepage or contact BioPaatra Products directly if you need
              assistance with product specifications, samples, or quotations.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="inline-flex items-center gap-2 rounded-full bg-[#294B37] px-6 py-3 text-sm font-medium text-[#F4F1E8] hover:bg-[#1E3829] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Return to homepage</span>
              </button>
              <a
                href={`mailto:${SITE_BRAND.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#20231D]/20 bg-[#F4F1E8] px-5 py-3 text-sm font-medium text-[#20231D] hover:border-[#294B37] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#294B37]" />
                <span>Email us</span>
              </a>
              <a
                href={SITE_BRAND.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#20231D]/20 bg-[#F4F1E8] px-5 py-3 text-sm font-medium text-[#20231D] hover:border-[#294B37] transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#294B37]" />
                <span>{SITE_BRAND.phoneDisplay}</span>
              </a>
            </div>
            <p className="text-xs text-[#20231D]/55">
              Call hours: {SITE_BRAND.phoneHours}
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, type ReactNode } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { AppErrorBoundary } from './components/AppErrorBoundary';
import { AmbientCursor, PageTransition, ScrollProgressBar } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { SustainabilityPage } from './pages/SustainabilityPage';
import { AboutPage } from './pages/AboutPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function InnerPageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1E8] text-[#20231D]">
      <SiteHeader />
      <main className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <SiteFooter />
    </div>
  );
}

function HomeLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F1E8] text-[#20231D]">
      <HomePage />
      <SiteFooter />
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomeLayout />} />
        <Route
          path="/products"
          element={
            <InnerPageLayout>
              <ProductsPage />
            </InnerPageLayout>
          }
        />
        <Route
          path="/products/:slug"
          element={
            <InnerPageLayout>
              <ProductDetailPage />
            </InnerPageLayout>
          }
        />
        <Route
          path="/solutions"
          element={
            <InnerPageLayout>
              <SolutionsPage />
            </InnerPageLayout>
          }
        />
        <Route
          path="/sustainability"
          element={
            <InnerPageLayout>
              <SustainabilityPage />
            </InnerPageLayout>
          }
        />
        <Route
          path="/about"
          element={
            <InnerPageLayout>
              <AboutPage />
            </InnerPageLayout>
          }
        />
        <Route
          path="/faq"
          element={
            <InnerPageLayout>
              <FaqPage />
            </InnerPageLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <InnerPageLayout>
              <ContactPage />
            </InnerPageLayout>
          }
        />
        <Route
          path="*"
          element={
            <InnerPageLayout>
              <NotFoundPage />
            </InnerPageLayout>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppErrorBoundary>
        <BrowserRouter>
          <AmbientCursor />
          <ScrollProgressBar />
          <ScrollToTop />
          <AnimatedRoutes />
        </BrowserRouter>
      </AppErrorBoundary>
    </MotionConfig>
  );
}

import { type ReactNode, useEffect } from 'react';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';

interface LegalPageLayoutProps {
  title: string;
  description: string;
  heading: string;
  effectiveDate?: string;
  children: ReactNode;
}

export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-bold leading-snug text-black sm:text-xl">{heading}</h2>
      <div className="space-y-3 text-sm leading-7 text-black/80 sm:text-base">
        {children}
      </div>
    </section>
  );
}

export default function LegalPageLayout({
  title,
  description,
  heading,
  effectiveDate,
  children,
}: LegalPageLayoutProps) {
  useEffect(() => {
    document.title = title;

    const setMetaContent = (
      attribute: 'name' | 'property',
      key: string,
      content: string,
    ) => {
      let element = document.head.querySelector<HTMLMetaElement>(
        `meta[${attribute}="${key}"]`,
      );
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.content = content;
    };

    setMetaContent('name', 'description', description);
    setMetaContent('property', 'og:title', title);
    setMetaContent('property', 'og:description', description);
    setMetaContent('name', 'twitter:title', title);
    setMetaContent('name', 'twitter:description', description);
  }, [description, title]);

  return (
    <>
      <SiteHeader onLead={() => window.location.assign('/#contact')} />
      <main className="min-h-screen bg-[#f4f7f1] px-5 pb-16 pt-28 font-sans text-black sm:px-8 sm:pb-20 sm:pt-36">
        <div className="mx-auto max-w-4xl">
          <aside
            role="note"
            className="mb-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950"
          >
            This document is for general information and does not constitute legal advice. Consult a qualified lawyer for legal matters.
          </aside>
          <article className="rounded-3xl border border-black/10 bg-white px-5 py-7 shadow-[0_12px_32px_rgba(15,23,42,.05)] sm:px-10 sm:py-11">
            <header className="border-b border-black/10 pb-6">
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-black sm:text-4xl">
                {heading}
              </h1>
              {effectiveDate && (
                <p className="mt-3 text-sm font-medium text-black/60">
                  Effective date: {effectiveDate}
                </p>
              )}
            </header>
            <div className="mt-8 space-y-8">{children}</div>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

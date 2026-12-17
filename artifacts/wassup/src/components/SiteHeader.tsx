import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import LanguageSelector from '@/components/LanguageSelector';
import logoPath from '../assets/airavata-technologies-logo.svg';

export default function SiteHeader({ onLead }: { onLead: () => void }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setOpen(false);

  return (
    <header
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          closeMenu();
          menuButtonRef.current?.focus();
        }
      }}
      className="absolute inset-x-0 top-0 z-40 border-b border-black/5 bg-white/95 shadow-[0_4px_18px_rgba(10,20,10,.06)] backdrop-blur-md"
    >
      <div className="site-header-shell relative flex h-16 items-center justify-between sm:h-[72px] lg:h-[84px]">
        <a
          href="/#top"
          data-testid="link-logo"
          className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 shrink-0 items-center lg:static lg:translate-x-0 lg:translate-y-0"
        >
          <img
            src={logoPath}
            alt="AtWassup — AI WhatsApp Marketing Automation"
            className="header-logo-image h-[72px] w-[min(340px,calc(100vw_-_80px))] object-cover object-[center_52%] sm:h-[76px] sm:w-[min(340px,calc(100vw_-_80px))] lg:h-[84px] lg:w-[min(360px,calc(100vw_-_104px))]"
          />
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex xl:gap-8">
          <a data-testid="link-ai-features" href="/#features" className="site-nav-link">{t('nav.features')}</a>
          <a data-testid="link-how-it-works" href="/#how-it-works" className="site-nav-link">{t('nav.howItWorks')}</a>
          <a data-testid="link-pricing" href="/#pricing" className="site-nav-link">{t('nav.pricing')}</a>
          <a data-testid="link-contact" href="/#contact" className="site-nav-link">{t('nav.contact')}</a>
        </nav>
        <div className="site-nav-actions hidden lg:flex">
          <button data-testid="button-book-demo" onClick={onLead} className="header-action header-action-primary">{t('nav.scheduleDemo')}</button>
          <a data-testid="button-login" href="https://app.atwassup.com" className="header-action header-action-secondary">{t('nav.login')}</a>
          <LanguageSelector />
        </div>
        <button
          ref={menuButtonRef}
          type="button"
          data-testid="button-mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation-panel"
          className="relative z-10 ml-auto flex h-11 w-11 shrink-0 items-center justify-center text-black transition-colors hover:text-[#3acd32] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3acd32] lg:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <div
        id="mobile-navigation-panel"
        aria-hidden={!open}
        inert={!open}
        className={`section-shell mobile-menu-shell lg:hidden${open ? ' is-open' : ''}`}
      >
        <nav aria-label="Mobile navigation" className="mobile-menu-panel mb-3 rounded-2xl border border-black/10 bg-white p-3 shadow-xl">
          <a data-testid="mobile-link-ai-features" href="/#features" onClick={closeMenu} className="site-nav-link">{t('nav.features')}</a>
          <a data-testid="mobile-link-how-it-works" href="/#how-it-works" onClick={closeMenu} className="site-nav-link">{t('nav.howItWorks')}</a>
          <a data-testid="mobile-link-pricing" href="/#pricing" onClick={closeMenu} className="site-nav-link">{t('nav.pricing')}</a>
          <a data-testid="mobile-link-contact" href="/#contact" onClick={closeMenu} className="site-nav-link">{t('nav.contact')}</a>
          <div className="mt-3">
            <LanguageSelector mobile />
          </div>
          <div className="mobile-menu-actions mt-3 grid grid-cols-2 gap-2">
            <button
              data-testid="mobile-button-book-demo"
              onClick={() => {
                closeMenu();
                onLead();
              }}
              className="header-action header-action-primary w-full"
            >
              {t('nav.scheduleDemo')}
            </button>
            <a data-testid="mobile-link-login" href="https://app.atwassup.com" onClick={closeMenu} className="header-action header-action-secondary w-full">{t('nav.login')}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}

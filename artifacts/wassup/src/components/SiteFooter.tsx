import { useTranslation } from 'react-i18next';
import madeInIndiaFlagPath from '../assets/made-in-india-flag.png';
import metaBusinessPartnerPath from '../assets/meta-business-partner.webp';
import logoPath from '../assets/airavata-technologies-logo.svg';
import contactEmailPath from '../assets/contact-email.png';
import contactLocationPath from '../assets/contact-location.png';
import contactPhonePath from '../assets/contact-phone.png';
import socialFacebookPath from '../assets/social-facebook.png';
import socialInstagramPath from '../assets/social-instagram.png';
import socialLinkedinPath from '../assets/social-linkedin.png';
import socialYoutubePath from '../assets/social-youtube.png';
import { officeMapEmbedUrl, officeMapUrl } from '@/constants/site-contact';

export default function SiteFooter() {
  const { t } = useTranslation();

  return (
    <footer
      id="footer"
      className="relative overflow-hidden border-t border-black/5 bg-white pt-12 pb-[calc(1rem+env(safe-area-inset-bottom))] font-sans text-black sm:pt-14 sm:pb-5"
      data-testid="footer"
    >
      <div className="relative mx-auto w-[calc(100%-40px)] max-w-[1440px] sm:w-[calc(100%-64px)] lg:w-[calc(100%-80px)]">
        <div className="grid grid-cols-2 gap-x-5 gap-y-8 pb-3 md:gap-x-10 md:gap-y-9 xl:grid-cols-[1.2fr_.7fr_1.2fr_.85fr_1.2fr] xl:gap-x-7">
          <div className="order-1 col-span-2 md:order-5 md:col-span-1 xl:order-1">
            <a href="/#top" aria-label="AtWassup home" data-testid="footer-link-home">
              <img
                src={logoPath}
                alt="AtWassup — AI WhatsApp Marketing Automation"
                className="h-[90px] w-full max-w-[320px] object-cover object-[center_52%]"
              />
            </a>
            <p className="mt-2 max-w-[290px] text-base leading-relaxed text-black">
              {t('site.footerTagline')}
            </p>
            <div className="mt-5 flex items-center">
              <img
                src={metaBusinessPartnerPath}
                alt="Meta Business Partner"
                data-testid="footer-meta-business-partner"
                loading="lazy"
                decoding="async"
                className="h-[56px] w-[165px] object-contain object-left"
              />
            </div>
            <div className="mt-5 flex items-center gap-3" role="group" aria-label="Social media">
              {[
                { name: 'Facebook', image: socialFacebookPath },
                { name: 'Instagram', image: socialInstagramPath },
                { name: 'YouTube', image: socialYoutubePath },
                { name: 'LinkedIn', image: socialLinkedinPath },
              ].map(({ name, image }) => (
                <span
                  key={name}
                  role="img"
                  aria-label={`${name} link to be added`}
                  title={`${name} link coming soon`}
                  data-testid={`footer-social-${name.toLowerCase()}`}
                  className="flex h-10 w-10 items-center justify-center transition-opacity hover:opacity-75"
                >
                  <img src={image} alt="" loading="lazy" decoding="async" className="h-8 w-8 object-contain" />
                </span>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation" className="order-2 md:order-1 xl:order-2">
            <h2 className="text-sm font-bold uppercase tracking-[.12em] text-black">{t('site.footerExplore')}</h2>
            <ul className="mt-4 space-y-3.5 text-base font-medium text-black">
              <li><a data-testid="footer-link-features" href="/#features" className="transition hover:text-black">{t('nav.features')}</a></li>
              <li><a data-testid="footer-link-how-it-works" href="/#how-it-works" className="transition hover:text-black">{t('nav.howItWorks')}</a></li>
              <li><a data-testid="footer-link-pricing" href="/#pricing" className="transition hover:text-black">{t('nav.pricing')}</a></li>
              <li><a data-testid="footer-link-contact" href="/#contact" className="transition hover:text-black">{t('nav.contact')}</a></li>
            </ul>
          </nav>

          <div className="order-4 col-span-2 md:order-2 md:col-span-1" data-testid="footer-company-contact">
            <h2 className="text-sm font-bold uppercase tracking-[.12em] text-black">{t('nav.contact')}</h2>
            <div className="mt-4 space-y-4">
              <a
                href="tel:+918600126395"
                data-testid="footer-contact-phone"
                className="flex items-center gap-3 text-base font-medium text-black transition hover:text-black"
              >
                <img src={contactPhonePath} alt="" loading="lazy" decoding="async" className="h-6 w-6 shrink-0 object-contain" />
                +91 86001 26395
              </a>
              <a
                href="mailto:info@atwassup.com"
                data-testid="footer-contact-email"
                className="flex items-center gap-3 text-base font-medium text-black transition hover:text-black"
              >
                <img src={contactEmailPath} alt="" loading="lazy" decoding="async" className="h-6 w-6 shrink-0 object-contain" />
                info@atwassup.com
              </a>
              <a
                href={officeMapUrl}
                target="_blank"
                rel="noreferrer"
                data-testid="footer-link-directions"
                className="flex items-start gap-3 text-base font-medium leading-6 text-black transition hover:text-black"
              >
                <img src={contactLocationPath} alt="" loading="lazy" decoding="async" className="mt-0.5 h-6 w-6 shrink-0 object-contain" />
                <span>
                  Khanna Compound, Chawl No. 8/1, Vitthalwadi Road, Near Hanuman Mandir, Ulhasnagar 3, Ulhasnagar, Thane, Maharashtra - 421002, India
                </span>
              </a>
            </div>
          </div>

          <nav aria-label="Legal" className="order-3 md:order-3 xl:order-4">
            <h2 className="text-sm font-bold uppercase tracking-[.12em] text-black">{t('site.footerLegal')}</h2>
            <ul className="mt-4 space-y-3.5 text-base font-medium text-black">
              <li>
                <a
                  href="/privacy-policy"
                  data-testid="footer-link-privacy-policy"
                  className="block transition hover:text-[#3acd32]"
                >
                  {t('site.privacyPolicy')}
                </a>
              </li>
              <li>
                <a
                  href="/refund-policy"
                  data-testid="footer-link-refund-policy"
                  className="block transition hover:text-[#3acd32]"
                >
                  {t('site.refundPolicy')}
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  data-testid="footer-link-terms"
                  className="block transition hover:text-[#3acd32]"
                >
                  {t('site.termsConditions')}
                </a>
              </li>
            </ul>
          </nav>

          <div className="order-5 col-span-2 md:order-4 md:col-span-1 xl:order-5">
            <h2 className="text-sm font-bold uppercase tracking-[.12em] text-black">{t('site.footerFindUs')}</h2>
            <div className="relative mt-4 h-[190px] overflow-hidden rounded-2xl border border-black/10 bg-[#f4f7f1]">
              <iframe
                title="AtWassup office location in Ulhasnagar, Thane"
                src={officeMapEmbedUrl}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col items-start gap-3 pt-4 text-xs text-black sm:flex-row sm:items-center sm:justify-start sm:text-sm">
          <div className="flex w-full flex-nowrap items-center gap-2 sm:contents">
            <p className="shrink-0 whitespace-nowrap text-left text-[11px] sm:text-sm">
              © {new Date().getFullYear()} AtWassup. {t('site.footerRights')}
            </p>
            <div className="inline-flex shrink-0 items-center gap-1.5" data-testid="footer-made-in-india">
              <img
                src={madeInIndiaFlagPath}
                alt=""
                className="h-6 w-9 object-contain sm:h-9 sm:w-[54px]"
              />
              <span className="whitespace-nowrap text-[11px] font-normal text-black sm:text-sm">{t('site.footerMadeInIndia')}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

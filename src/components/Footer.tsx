import { BrandMark } from './BrandMark';
import { PHARMACY_PROFILE } from '../data/pharmacyData';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-[#DDE7E3] bg-[#F7FAF8] text-[#2C3F39]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-flex items-center gap-2.5 text-[17px] font-semibold tracking-tight text-[#0F1D19]"
            >
              <BrandMark className="h-6 w-6" />
              <span>{PHARMACY_PROFILE.name}</span>
            </a>
            <p className="mt-2 text-sm font-medium text-[#0F5C43]">
              {PHARMACY_PROFILE.tagline}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#516660]">
              A client-ready digital storefront demonstration tailored for independent retail pharmacies in Uttar Pradesh, India.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-[#0F1D19]">Website</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#516660]">
              <li>
                <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-[#0F5C43]">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/medicines"
                  onClick={(e) => handleLink(e, '/medicines')}
                  className="hover:text-[#0F5C43]"
                >
                  Medicine Catalogue
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleLink(e, '/about')}
                  className="hover:text-[#0F5C43]"
                >
                  About Pharmacy
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, '/contact')}
                  className="hover:text-[#0F5C43]"
                >
                  Contact &amp; Hours
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#0F1D19]">Compliance &amp; Demo</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#516660]">
              <li>
                <a
                  href="/compliance#pharmacist"
                  onClick={(e) => handleLink(e, '/compliance#pharmacist')}
                  className="hover:text-[#0F5C43]"
                >
                  Pharmacist Information
                </a>
              </li>
              <li>
                <a
                  href="/compliance#licences"
                  onClick={(e) => handleLink(e, '/compliance#licences')}
                  className="hover:text-[#0F5C43]"
                >
                  Licence Details (Placeholder)
                </a>
              </li>
              <li>
                <a
                  href="/admin-preview"
                  onClick={(e) => handleLink(e, '/admin-preview')}
                  className="hover:text-[#0F5C43]"
                >
                  Demo Admin Dashboard
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#0F1D19]">Store Counter (Placeholder)</h3>
            <address className="mt-4 space-y-2 text-sm not-italic leading-relaxed text-[#516660]">
              <p>{PHARMACY_PROFILE.address.line1}</p>
              <p>{PHARMACY_PROFILE.address.cityState}</p>
              <p className="font-mono text-xs text-[#2C3F39] tabular-nums">
                {PHARMACY_PROFILE.contact.phoneDisplay}
              </p>
              <p className="break-all text-xs">{PHARMACY_PROFILE.contact.email}</p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#DDE7E3] pt-6 text-xs text-[#516660] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {PHARMACY_PROFILE.name}. Demonstration version only — no live orders, payments, or medical advice.
          </p>
          <p className="shrink-0">All figures &amp; credentials are placeholders.</p>
        </div>
      </div>
    </footer>
  );
}

import { useState } from 'react';
import {
  ArrowRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Search,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { StaticLocationMap } from '../components/StaticLocationMap';
import {
  buildWhatsAppUrl,
  MEDICINE_CATEGORIES,
  PHARMACIST_INFO,
  PHARMACY_MEDIA,
  PHARMACY_PROFILE,
} from '../data/pharmacyData';
import type { Medicine } from '../types/pharmacy';

interface HomePageProps {
  medicines: Medicine[];
  onNavigate: (path: string) => void;
  onSelectMedicine: (medicine: Medicine) => void;
}

export function HomePage({ medicines, onNavigate, onSelectMedicine }: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      onNavigate(`/medicines?q=${encodeURIComponent(trimmed)}`);
    } else {
      onNavigate('/medicines');
    }
  };

  const handleCategoryClick = (categoryName: string) => {
    onNavigate(`/medicines?category=${encodeURIComponent(categoryName)}`);
  };

  const sampleSpotlight = medicines.slice(0, 4);
  const wellnessCategory = MEDICINE_CATEGORIES.find(
    (c) => c.name === 'Vitamins & Supplements',
  );
  const deviceCategory = MEDICINE_CATEGORIES.find(
    (c) => c.name === 'Medical Devices',
  );
  const remainingCategories = MEDICINE_CATEGORIES.filter(
    (c) => c.name !== 'Vitamins & Supplements' && c.name !== 'Medical Devices',
  );

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="border-b border-[#DDE7E3] bg-[#F7FAF8]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium text-[#0F5C43]">
                {PHARMACY_PROFILE.establishedYearLabel}
              </p>

              <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-[#0F1D19]">
                Your Health, Our Priority.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#516660] sm:text-[17px]">
                {PHARMACY_PROFILE.shortIntro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/medicines')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0F5C43] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0B4633] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C43]"
                >
                  <span>Browse Medicine Catalogue</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/compliance')}
                  className="inline-flex min-h-[44px] items-center justify-center border-b border-[#0F5C43]/40 px-1 py-2 text-sm font-medium text-[#0F5C43] transition-colors hover:border-[#0F5C43] hover:text-[#083326]"
                >
                  Pharmacist &amp; Licence Details
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-64 overflow-hidden rounded-md border border-[#DDE7E3] bg-[#EEF5F2] sm:h-80 lg:h-full lg:min-h-[380px]">
                <SafeImage
                  src={PHARMACY_MEDIA.heroInterior}
                  alt="Modern Aarogya Pharmacy interior with clean shelving, warm timber counter, and deep medical green panels"
                  fallbackLabel="Aarogya Pharmacy Interior (Sample)"
                  loading="eager"
                />
              </div>
            </div>
          </div>

          {/* Search Medicines Bar — Full-width row below hero split */}
          <div className="mt-10 rounded-md border border-[#DDE7E3] bg-white p-5 sm:p-6">
            <form
              onSubmit={handleSearchSubmit}
              className="flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <label htmlFor="hero-medicine-search" className="sr-only">
                Search sample medicines by name or generic salt
              </label>
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6D807A]"
                  aria-hidden="true"
                />
                <input
                  id="hero-medicine-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search sample medicines by name, generic salt, or manufacturer..."
                  className="min-h-[46px] w-full rounded-md border border-[#C5D4CE] bg-white pl-10 pr-4 text-sm text-[#0F1D19] placeholder:text-[#6D807A] focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
                />
              </div>
              <button
                type="submit"
                className="min-h-[46px] shrink-0 rounded-md bg-[#0F5C43] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B4633]"
              >
                Search Catalogue
              </button>
            </form>

            <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#516660]">
              <span className="font-medium text-[#2C3F39]">Quick browse:</span>
              {sampleSpotlight.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectMedicine(item)}
                  className="border-b border-transparent text-[#0F5C43] transition-colors hover:border-[#0F5C43]"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Medicine Categories (Asymmetric Layout) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#EEF5F2] pb-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[#0F1D19] sm:text-3xl">
              Featured Medicine Categories
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#516660]">
              Organised sample sections illustrating how patients navigate everyday essentials, chronic-care prescription items, and home health equipment.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/medicines')}
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#0F5C43] hover:text-[#083326]"
          >
            <span>View all {medicines.length} sample entries</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Visual Lead Pair */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {[wellnessCategory, deviceCategory].filter(Boolean).map((cat) => {
            if (!cat) return null;
            const count = medicines.filter((m) => m.category === cat.name).length;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => handleCategoryClick(cat.name)}
                className="group overflow-hidden rounded-md border border-[#DDE7E3] bg-white text-left transition-colors hover:border-[#0F5C43]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C43]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF5F2]">
                  <SafeImage
                    src={cat.image || PHARMACY_MEDIA.wellnessCare}
                    alt={cat.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    fallbackLabel={cat.name}
                  />
                </div>
                <div className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <h3 className="text-lg font-semibold text-[#0F1D19] group-hover:text-[#0F5C43]">
                      {cat.name}
                    </h3>
                    <p className="mt-1 text-sm text-[#516660]">{cat.summary}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-[#516660] tabular-nums">
                    {count} {count === 1 ? 'item' : 'items'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Clean Hairline Index List for Remaining Categories */}
        <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-[#DDE7E3] bg-[#DDE7E3] sm:grid-cols-2 lg:grid-cols-5">
          {remainingCategories.map((cat) => {
            const count = medicines.filter((m) => m.category === cat.name).length;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => handleCategoryClick(cat.name)}
                className="flex flex-col justify-between bg-white p-5 text-left transition-colors hover:bg-[#F7FAF8] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0F5C43]"
              >
                <div>
                  <p className="font-mono text-xs text-[#6D807A] tabular-nums">
                    {count} sample {count === 1 ? 'item' : 'items'}
                  </p>
                  <h3 className="mt-2 text-sm font-semibold text-[#0F1D19]">{cat.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#516660]">
                    {cat.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0F5C43]">
                  <span>Browse</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Why Choose Our Pharmacy */}
      <section className="border-y border-[#DDE7E3] bg-[#F7FAF8]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight text-[#0F1D19] sm:text-3xl">
              Why Patients Value This Pharmacy Experience
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#516660]">
              Built around straightforward counter communication, responsible prescription handling, and clear regulatory transparency.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
            {PHARMACY_PROFILE.services.map((service) => (
              <div
                key={service.number}
                className="border-t border-[#C5D4CE] pt-5"
              >
                <p className="font-mono text-xs font-medium text-[#0F5C43] tabular-nums">
                  {service.number}.
                </p>
                <h3 className="mt-2 text-lg font-semibold text-[#0F1D19]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#516660]">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pharmacist Information Preview */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <div className="aspect-[3/4] overflow-hidden rounded-md border border-[#DDE7E3] bg-[#EEF5F2]">
              <SafeImage
                src={PHARMACIST_INFO.portraitUrl}
                alt="Placeholder portrait of registered pharmacist inside a modern pharmacy"
                className="h-full w-full object-cover object-top"
                fallbackLabel="Pharmacist Portrait Placeholder"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xs font-medium text-[#0F5C43]">
              Registered Pharmacist Preview · Placeholder Fields
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F1D19] sm:text-3xl">
              Accountable Guidance at the Dispensing Counter
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#516660]">
              {PHARMACIST_INFO.bio}
            </p>

            <dl className="mt-7 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-[#DDE7E3] pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-[#6D807A]">Pharmacist Name</dt>
                <dd className="mt-1 text-sm font-semibold text-[#0F1D19]">
                  {PHARMACIST_INFO.name}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6D807A]">Qualification</dt>
                <dd className="mt-1 text-sm font-medium text-[#0F1D19]">
                  {PHARMACIST_INFO.qualification}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6D807A]">State Registration Number</dt>
                <dd className="mt-1 font-mono text-xs font-medium text-[#0F1D19] tabular-nums">
                  {PHARMACIST_INFO.registrationNumber}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6D807A]">Typical Counter Presence</dt>
                <dd className="mt-1 text-sm font-medium text-[#0F1D19]">
                  {PHARMACIST_INFO.consultationHours}
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/compliance')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#0F5C43] px-5 py-2 text-sm font-semibold text-[#0F5C43] transition-colors hover:bg-[#F1F6F4]"
              >
                <span>View Pharmacist &amp; Licence Details</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="text-sm font-medium text-[#516660] hover:text-[#0F1D19]"
              >
                Learn more about the pharmacy
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Location Section */}
      <section className="border-t border-[#DDE7E3] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-[#0F1D19] sm:text-3xl">
                  Visit or Reach the Counter
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#516660]">
                  Placeholder contact and location information prepared for direct replacement with your pharmacy’s verified details.
                </p>

                <div className="mt-7 space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C43]" aria-hidden="true" />
                    <div className="text-[#2C3F39]">
                      <p className="font-semibold text-[#0F1D19]">Store Address (Placeholder)</p>
                      <p className="mt-0.5 text-[#516660]">{PHARMACY_PROFILE.address.line1}</p>
                      <p className="text-[#516660]">{PHARMACY_PROFILE.address.line2}</p>
                      <p className="text-[#516660]">
                        {PHARMACY_PROFILE.address.cityState} — {PHARMACY_PROFILE.address.pinCode}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C43]" aria-hidden="true" />
                    <div className="text-[#2C3F39]">
                      <p className="font-semibold text-[#0F1D19]">Opening Hours (Sample)</p>
                      <div className="mt-1 space-y-1 text-[#516660]">
                        {PHARMACY_PROFILE.openingHours.map((slot) => (
                          <p key={slot.days} className="tabular-nums">
                            <span className="font-medium text-[#2C3F39]">{slot.days}:</span>{' '}
                            {slot.hours}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C43]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#0F1D19]">Phone (Placeholder)</p>
                      <a
                        href={PHARMACY_PROFILE.contact.phoneHref}
                        className="mt-0.5 inline-block font-mono text-sm text-[#0F5C43] tabular-nums hover:underline"
                      >
                        {PHARMACY_PROFILE.contact.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#0F5C43] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B4633]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Enquiry (Demo)</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#C5D4CE] bg-white px-5 py-2.5 text-sm font-medium text-[#0F1D19] transition-colors hover:bg-[#F7FAF8]"
                >
                  Full Contact Page
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <StaticLocationMap />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { ArrowRight } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { PHARMACY_MEDIA, PHARMACY_PROFILE } from '../data/pharmacyData';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="bg-white">
      {/* Intro Header */}
      <section className="border-b border-[#DDE7E3] bg-[#F7FAF8]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium text-[#0F5C43]">About the Pharmacy</p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0F1D19] sm:text-4xl">
                Built for Clarity, Care, and Everyday Trust
              </h1>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#516660] sm:text-[15px]">
                {PHARMACY_PROFILE.fullStory.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/compliance')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#0F5C43] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0B4633]"
                >
                  <span>View Compliance Details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="text-sm font-medium text-[#0F5C43] hover:text-[#083326]"
                >
                  Contact Store Counter
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden rounded-md border border-[#DDE7E3] bg-[#EEF5F2]">
                <SafeImage
                  src={PHARMACY_MEDIA.dispensaryCounter}
                  alt="Clean pharmacy dispensing counter showing neatly organised folders and glass jars"
                  fallbackLabel="Pharmacy Dispensing Environment (Sample)"
                />
              </div>
              <p className="mt-2.5 text-xs text-[#6D807A]">
                Illustrative pharmacy environment photograph. Replaced with verified storefront images for a live client launch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Values */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-[#0F1D19] sm:text-3xl">
            Mission &amp; Operating Values
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#516660]">
            A practical approach to neighbourhood healthcare communication—putting verifiable details ahead of promotional clutter.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PHARMACY_PROFILE.values.map((val, idx) => (
            <div key={val.title} className="border-t border-[#C5D4CE] pt-5">
              <p className="font-mono text-xs text-[#0F5C43] tabular-nums">
                0{idx + 1}.
              </p>
              <h3 className="mt-2 text-lg font-semibold text-[#0F1D19]">{val.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#516660]">{val.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Overview */}
      <section className="border-t border-[#DDE7E3] bg-[#F7FAF8]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-semibold tracking-tight text-[#0F1D19]">
                Pharmacy Services
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#516660]">
                Standard services represented in this client demo. Additional local services such as diagnostic sample collection partnerships or chronic refill reminders can be customised if applicable.
              </p>
            </div>

            <div className="divide-y divide-[#DDE7E3] border-y border-[#DDE7E3] lg:col-span-8">
              {PHARMACY_PROFILE.services.map((service) => (
                <div
                  key={service.number}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <span className="font-mono text-xs font-medium text-[#0F5C43] tabular-nums sm:col-span-1">
                    {service.number}
                  </span>
                  <div className="sm:col-span-11">
                    <h3 className="text-base font-semibold text-[#0F1D19]">{service.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#516660]">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Demo Environment Preview Strip */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-md border border-[#DDE7E3] bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-xl">
            <h2 className="text-lg font-semibold text-[#0F1D19]">
              Preview How Owners Manage Catalogue Records
            </h2>
            <p className="mt-1.5 text-sm text-[#516660]">
              Open the interactive Demo Admin Dashboard to test adding, editing, and updating sample medicine availability in session state.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/admin-preview')}
            className="shrink-0 rounded-md bg-[#0F5C43] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B4633]"
          >
            Open Admin Demo
          </button>
        </div>
      </section>
    </div>
  );
}

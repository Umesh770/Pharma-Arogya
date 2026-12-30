import { ShieldAlert } from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { LICENCE_RECORDS, PHARMACIST_INFO } from '../data/pharmacyData';

export function CompliancePage() {
  return (
    <div className="bg-white">
      <section className="border-b border-[#DDE7E3] bg-[#F7FAF8]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-[#0F5C43]">Regulatory Disclosure Layout</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0F1D19] sm:text-4xl">
            Pharmacist &amp; Licence Information
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#516660] sm:text-base">
            Structured transparency sections demonstrating where registered pharmacist details and retail drug licence records are presented for patients and inspectors.
          </p>

          <div className="mt-5 flex items-start gap-2.5 rounded-md border border-[#F2D5BE] bg-[#FDF6EF] px-4 py-3 text-xs leading-relaxed text-[#7C2D12]">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#9A3412]" aria-hidden="true" />
            <span>
              <strong className="font-semibold">Demonstration Placeholders Only:</strong> Every registration number, licence number, proprietor name, and premises address below is visibly marked as a sample placeholder. No real credentials are used or implied.
            </span>
          </div>
        </div>
      </section>

      {/* Pharmacist Information */}
      <section
        id="pharmacist"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="border-b border-[#EEF5F2] pb-4">
          <h2 className="text-2xl font-semibold tracking-tight text-[#0F1D19]">
            Pharmacist Information
          </h2>
          <p className="mt-1.5 text-sm text-[#516660]">
            Separated profile fields ready to be populated with verified Uttar Pradesh State Pharmacy Council details.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-4 lg:col-span-3">
            <div className="aspect-[3/4] overflow-hidden rounded-md border border-[#DDE7E3] bg-[#EEF5F2]">
              <SafeImage
                src={PHARMACIST_INFO.portraitUrl}
                alt="Placeholder photograph slot for registered pharmacist"
                className="h-full w-full object-cover object-top"
                fallbackLabel="Photograph Placeholder"
              />
            </div>
            <p className="mt-2.5 text-xs text-[#6D807A]">
              Photograph placeholder — replace with verified headshot before launch.
            </p>
          </div>

          <div className="md:col-span-8 lg:col-span-9">
            <dl className="divide-y divide-[#EEF5F2] border-y border-[#DDE7E3]">
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                <dt className="text-xs font-medium text-[#6D807A]">Pharmacist Name</dt>
                <dd className="text-sm font-semibold text-[#0F1D19] sm:col-span-2">
                  {PHARMACIST_INFO.name}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                <dt className="text-xs font-medium text-[#6D807A]">Designation</dt>
                <dd className="text-sm text-[#2C3F39] sm:col-span-2">
                  {PHARMACIST_INFO.designation}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                <dt className="text-xs font-medium text-[#6D807A]">Registration Number</dt>
                <dd className="font-mono text-sm font-medium text-[#0F1D19] tabular-nums sm:col-span-2">
                  {PHARMACIST_INFO.registrationNumber}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                <dt className="text-xs font-medium text-[#6D807A]">Professional Qualification</dt>
                <dd className="text-sm text-[#2C3F39] sm:col-span-2">
                  {PHARMACIST_INFO.qualification}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                <dt className="text-xs font-medium text-[#6D807A]">Experience</dt>
                <dd className="text-sm text-[#2C3F39] sm:col-span-2">
                  {PHARMACIST_INFO.experienceNote}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                <dt className="text-xs font-medium text-[#6D807A]">Languages Spoken</dt>
                <dd className="text-sm text-[#2C3F39] sm:col-span-2">
                  {PHARMACIST_INFO.languages}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4">
                <dt className="text-xs font-medium text-[#6D807A]">Counter Presence Hours</dt>
                <dd className="text-sm text-[#2C3F39] tabular-nums sm:col-span-2">
                  {PHARMACIST_INFO.consultationHours}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Licence Information */}
      <section
        id="licences"
        className="scroll-mt-20 border-t border-[#DDE7E3] bg-[#F7FAF8]"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="border-b border-[#DDE7E3] pb-4">
            <h2 className="text-2xl font-semibold tracking-tight text-[#0F1D19]">
              Licence Information (Demonstration Placeholders)
            </h2>
            <p className="mt-1.5 text-sm text-[#516660]">
              Dedicated slots for retail drug licences (Form 20 / Form 21) and registered premises disclosures. Replace every placeholder with verified licence documents before publishing.
            </p>
          </div>

          <div className="mt-8 space-y-5">
            {LICENCE_RECORDS.map((record) => (
              <article
                key={record.id}
                className="rounded-md border border-[#DDE7E3] bg-white p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EEF5F2] pb-4">
                  <h3 className="text-lg font-semibold text-[#0F1D19]">
                    {record.licenceType}
                  </h3>
                  <span className="font-mono text-xs font-medium text-[#9A3412]">
                    Placeholder Record
                  </span>
                </div>

                <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <dt className="text-xs text-[#6D807A]">Pharmacy Licence Number</dt>
                    <dd className="mt-1 font-mono text-sm font-medium text-[#0F1D19] tabular-nums">
                      {record.licenceNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6D807A]">Licence Holder</dt>
                    <dd className="mt-1 font-medium text-[#0F1D19]">{record.licenceHolder}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6D807A]">Validity Period</dt>
                    <dd className="mt-1 font-mono text-xs text-[#2C3F39] tabular-nums">
                      {record.validityPeriod}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#6D807A]">Registered Premises Address</dt>
                    <dd className="mt-1 text-[#2C3F39]">{record.registeredPremises}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6D807A]">Issuing Authority Field</dt>
                    <dd className="mt-1 text-[#516660]">{record.issuingAuthorityLabel}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

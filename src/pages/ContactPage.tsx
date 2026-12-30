import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { StaticLocationMap } from '../components/StaticLocationMap';
import { buildWhatsAppUrl, PHARMACY_PROFILE } from '../data/pharmacyData';

interface EnquiryFormState {
  fullName: string;
  phone: string;
  topic: string;
  message: string;
}

const INITIAL_FORM: EnquiryFormState = {
  fullName: '',
  phone: '',
  topic: 'Availability Enquiry',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim()) {
      setError('Please enter your name.');
      return;
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setError('Please enter a valid 10-digit sample phone number.');
      return;
    }
    if (!form.message.trim()) {
      setError('Please enter a short message for the counter.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setError(null);
    setSubmitted(false);
  };

  return (
    <div className="bg-white">
      <section className="border-b border-[#DDE7E3] bg-[#F7FAF8]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-[#0F5C43]">Contact &amp; Location</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0F1D19] sm:text-4xl">
            Reach {PHARMACY_PROFILE.name}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#516660] sm:text-base">
            All contact numbers, email addresses, WhatsApp links, and map visuals on this page are replaceable placeholders for client demonstration.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Contact details */}
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-start gap-3.5 border-b border-[#EEF5F2] pb-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0F5C43]" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-[#0F1D19]">
                    Pharmacy Address (Placeholder)
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[#516660]">
                    {PHARMACY_PROFILE.address.line1}
                    <br />
                    {PHARMACY_PROFILE.address.line2}
                    <br />
                    {PHARMACY_PROFILE.address.cityState} — {PHARMACY_PROFILE.address.pinCode}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-b border-[#EEF5F2] pb-5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0F5C43]" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-[#0F1D19]">Phone Number (Placeholder)</h2>
                  <a
                    href={PHARMACY_PROFILE.contact.phoneHref}
                    className="mt-1 inline-block font-mono text-sm text-[#0F5C43] tabular-nums hover:underline"
                  >
                    {PHARMACY_PROFILE.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-b border-[#EEF5F2] pb-5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0F5C43]" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-[#0F1D19]">Email Address (Placeholder)</h2>
                  <a
                    href={`mailto:${PHARMACY_PROFILE.contact.email}`}
                    className="mt-1 inline-block break-all text-sm text-[#0F5C43] hover:underline"
                  >
                    {PHARMACY_PROFILE.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-b border-[#EEF5F2] pb-5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0F5C43]" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-[#0F1D19]">Opening Hours (Sample)</h2>
                  <ul className="mt-1.5 space-y-1.5 text-sm text-[#516660]">
                    {PHARMACY_PROFILE.openingHours.map((item) => (
                      <li key={item.days} className="tabular-nums">
                        <span className="font-medium text-[#2C3F39]">{item.days}:</span>{' '}
                        {item.hours}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="rounded-md border border-[#DDE7E3] bg-[#F7FAF8] p-5">
              <h2 className="text-sm font-semibold text-[#0F1D19]">WhatsApp Counter Enquiry</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#516660]">
                Opens WhatsApp using placeholder number{' '}
                <span className="font-mono text-[#2C3F39] tabular-nums">
                  {PHARMACY_PROFILE.contact.whatsappDisplay}
                </span>
                . Replace this number in <code className="font-mono text-[11px]">src/data/pharmacyData.ts</code> before deployment.
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#0F5C43] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B4633]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Start WhatsApp Chat (Placeholder)</span>
              </a>
            </div>
          </div>

          {/* Right: Demo Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-md border border-[#DDE7E3] bg-white p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-[#0F1D19]">
                General Enquiry Form (Frontend Demo)
              </h2>
              <p className="mt-1.5 text-sm text-[#516660]">
                Test form validation and confirmation states below. No message is transmitted or stored externally.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-md border border-[#C5D4CE] bg-[#F1F6F4] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#166534]" aria-hidden="true" />
                    <div>
                      <h3 className="text-base font-semibold text-[#0F1D19]">
                        Demo Enquiry Received Locally
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#2C3F39]">
                        Thank you, {form.fullName}. Your enquiry regarding “{form.topic}” passed validation in this frontend demonstration. No backend email or SMS was sent.
                      </p>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="mt-4 inline-flex min-h-[40px] items-center rounded-md border border-[#0F5C43] bg-white px-4 py-2 text-xs font-semibold text-[#0F5C43] hover:bg-[#F7FAF8]"
                      >
                        Send Another Test Enquiry
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  {error && (
                    <p
                      role="alert"
                      className="rounded-md border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-sm text-[#991B1B]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#2C3F39]">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Enter your name"
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C5D4CE] bg-white px-3.5 text-sm text-[#0F1D19] focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#2C3F39]">
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="e.g., 9000000000"
                        className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C5D4CE] bg-white px-3.5 font-mono text-sm text-[#0F1D19] tabular-nums focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-xs font-semibold text-[#2C3F39]">
                      Enquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="mt-1.5 min-h-[44px] w-full rounded-md border border-[#C5D4CE] bg-white px-3.5 text-sm text-[#0F1D19] focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
                    >
                      <option value="Availability Enquiry">Medicine Availability Enquiry</option>
                      <option value="Store Timings">Store Timings &amp; Directions</option>
                      <option value="Device Information">Home Medical Device Enquiry</option>
                      <option value="General Question">General Pharmacy Question</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-[#2C3F39]">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Write a brief general enquiry (please do not share sensitive medical records in this demo)."
                      className="mt-1.5 w-full rounded-md border border-[#C5D4CE] bg-white px-3.5 py-2.5 text-sm text-[#0F1D19] focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="min-h-[44px] rounded-md bg-[#0F5C43] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B4633]"
                  >
                    Submit Demo Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Static Location Illustration */}
        <div className="mt-14">
          <h2 className="text-xl font-semibold text-[#0F1D19]">
            Location Overview (Static Map Illustration)
          </h2>
          <p className="mt-1.5 text-sm text-[#516660]">
            No external Google Maps API is loaded in this demo. On client deployment, this block can display an approved static directions graphic or link to the verified storefront location.
          </p>
          <div className="mt-5">
            <StaticLocationMap />
          </div>
        </div>
      </section>
    </div>
  );
}

import { useEffect } from 'react';
import {
  CheckCircle2,
  FileText,
  MessageCircle,
  Phone,
  ShieldAlert,
  X,
  XCircle,
} from 'lucide-react';
import { buildWhatsAppUrl, PHARMACY_PROFILE } from '../data/pharmacyData';
import type { Medicine } from '../types/pharmacy';

interface MedicineDetailModalProps {
  medicine: Medicine | null;
  onClose: () => void;
}

export function MedicineDetailModal({ medicine, onClose }: MedicineDetailModalProps) {
  useEffect(() => {
    if (!medicine) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [medicine, onClose]);

  if (!medicine) return null;

  const isAvailable = medicine.availability === 'Available';
  const enquiryUrl = buildWhatsAppUrl(
    `Hello ${PHARMACY_PROFILE.name} (Demo), I would like to enquire about counter availability for "${medicine.name}" (${medicine.packSize}).`,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1D19]/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="medicine-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg border border-[#DDE7E3] bg-white p-6 shadow-xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-[#516660]">
              {medicine.category} <span aria-hidden="true">·</span>{' '}
              <span className="font-mono tabular-nums">{medicine.code}</span>
            </p>
            <h2
              id="medicine-modal-title"
              className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0F1D19]"
            >
              {medicine.name}
            </h2>
            <p className="mt-1 text-sm text-[#516660]">{medicine.genericName}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#DDE7E3] text-[#2C3F39] transition-colors hover:bg-[#F7FAF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C43]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-[#EEF5F2] py-4">
          <div>
            <p className="font-mono text-2xl font-medium text-[#0F1D19] tabular-nums">
              ₹{medicine.samplePriceInr.toFixed(2)}
            </p>
            <p className="text-xs text-[#6D807A]">Indicative sample price — demonstration data only</p>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 text-sm font-medium ${
              isAvailable ? 'text-[#166534]' : 'text-[#516660]'
            }`}
          >
            {isAvailable ? (
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <XCircle className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isAvailable ? 'Available (Sample)' : 'Out of Stock (Sample)'}</span>
          </span>
        </div>

        {medicine.prescriptionRequired ? (
          <div className="mt-5 flex items-start gap-3 rounded-md border border-[#F2D5BE] bg-[#FDF6EF] p-4 text-sm text-[#7C2D12]">
            <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#9A3412]" aria-hidden="true" />
            <div>
              <p className="font-semibold">Prescription Required</p>
              <p className="mt-1 text-xs leading-relaxed text-[#9A3412]">
                This sample item is classified as prescription-only. In a live pharmacy, it may only be dispensed against a valid prescription from a registered medical practitioner.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-5 flex items-start gap-3 rounded-md border border-[#DDE7E3] bg-[#F7FAF8] p-4 text-sm text-[#2C3F39]">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#0F5C43]" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-[#516660]">
              This listing is provided solely for product demonstration. It is not medical advice and does not recommend suitability for any individual patient.
            </p>
          </div>
        )}

        <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-[#6D807A]">Manufacturer (Sample)</dt>
            <dd className="mt-1 font-medium text-[#0F1D19]">{medicine.manufacturer}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#6D807A]">Dosage Form</dt>
            <dd className="mt-1 font-medium text-[#0F1D19]">{medicine.dosageForm}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#6D807A]">Pack Size</dt>
            <dd className="mt-1 font-medium text-[#0F1D19]">{medicine.packSize}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#6D807A]">Storage Note</dt>
            <dd className="mt-1 font-medium text-[#0F1D19]">{medicine.storageNote}</dd>
          </div>
        </dl>

        <div className="mt-5">
          <h3 className="text-xs text-[#6D807A]">Catalogue Notes</h3>
          <p className="mt-1 text-sm leading-relaxed text-[#2C3F39]">{medicine.description}</p>
        </div>

        <div className="mt-7 flex flex-col gap-3 border-t border-[#EEF5F2] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#6D807A]">Online ordering is intentionally disabled in this demo.</p>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PHARMACY_PROFILE.contact.phoneHref}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md border border-[#C5D4CE] bg-white px-4 py-2 text-xs font-semibold text-[#0F1D19] transition-colors hover:bg-[#F7FAF8]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Call Store</span>
            </a>
            <a
              href={enquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md bg-[#0F5C43] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B4633]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

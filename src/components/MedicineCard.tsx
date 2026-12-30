import { ArrowUpRight, CheckCircle2, FileText, XCircle } from 'lucide-react';
import type { Medicine } from '../types/pharmacy';

interface MedicineCardProps {
  medicine: Medicine;
  onSelect: (medicine: Medicine) => void;
}

export function MedicineCard({ medicine, onSelect }: MedicineCardProps) {
  const isAvailable = medicine.availability === 'Available';

  return (
    <article className="flex h-full flex-col justify-between rounded-md border border-[#DDE7E3] bg-white p-5 transition-colors duration-150 hover:border-[#0F5C43]/60">
      <div>
        {/* Quiet unboxed metadata line */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#516660]">
          <span>{medicine.category}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{medicine.code}</span>
        </div>

        <h3 className="mt-2.5 text-base font-semibold leading-snug text-[#0F1D19]">
          <button
            type="button"
            onClick={() => onSelect(medicine)}
            className="text-left transition-colors hover:text-[#0F5C43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C43]"
          >
            {medicine.name}
          </button>
        </h3>

        <p className="mt-1 text-sm text-[#516660]">{medicine.genericName}</p>
        <p className="mt-1 text-xs text-[#6D807A]">
          {medicine.manufacturer} · {medicine.packSize}
        </p>

        {medicine.prescriptionRequired && (
          <div className="mt-3.5 flex items-start gap-2 rounded bg-[#FDF6EF] px-2.5 py-2 text-xs font-medium text-[#9A3412]">
            <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Prescription required at dispensing counter</span>
          </div>
        )}
      </div>

      <div className="mt-5 flex items-end justify-between gap-4 border-t border-[#EEF5F2] pt-4">
        <div>
          <p className="font-mono text-base font-medium text-[#0F1D19] tabular-nums">
            ₹{medicine.samplePriceInr.toFixed(2)}
          </p>
          <p className="text-[11px] text-[#6D807A]">Sample price (demo)</p>
        </div>

        <div className="flex flex-col items-end gap-1.5">
          <span
            className={`inline-flex items-center gap-1 text-xs font-medium ${
              isAvailable ? 'text-[#166534]' : 'text-[#516660]'
            }`}
          >
            {isAvailable ? (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{isAvailable ? 'Available' : 'Out of Stock'}</span>
          </span>

          <button
            type="button"
            onClick={() => onSelect(medicine)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F5C43] hover:text-[#083326] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C43]"
          >
            <span>View details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

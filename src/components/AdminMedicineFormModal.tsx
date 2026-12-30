import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { MEDICINE_CATEGORIES } from '../data/pharmacyData';
import type { MedicineInput } from '../hooks/usePharmacyStore';
import type { AvailabilityStatus, Medicine, MedicineCategory } from '../types/pharmacy';

interface AdminMedicineFormModalProps {
  isOpen: boolean;
  editingMedicine: Medicine | null;
  onClose: () => void;
  onSubmit: (data: MedicineInput, editingId?: string) => void;
}

const EMPTY_FORM: MedicineInput = {
  code: '',
  name: '',
  genericName: '',
  manufacturer: 'Demo Labs India (Fictional)',
  category: 'Pain & Fever Relief',
  dosageForm: 'Tablet',
  packSize: 'Strip of 10 tablets',
  samplePriceInr: 45,
  availability: 'Available',
  prescriptionRequired: false,
  storageNote: 'Store in a cool, dry place below 30°C.',
  description: 'Sample demonstration entry created in the demo admin dashboard.',
};

export function AdminMedicineFormModal({
  isOpen,
  editingMedicine,
  onClose,
  onSubmit,
}: AdminMedicineFormModalProps) {
  const [form, setForm] = useState<MedicineInput>(EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (editingMedicine) {
      const { id: _id, ...rest } = editingMedicine;
      setForm(rest);
    } else {
      const randomCode = `DEM-${Math.floor(710 + Math.random() * 280)}`;
      setForm({ ...EMPTY_FORM, code: randomCode });
    }
    setError(null);
  }, [isOpen, editingMedicine]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please enter a medicine name.');
      return;
    }
    if (!form.genericName.trim()) {
      setError('Please enter a generic name or product type.');
      return;
    }
    if (Number.isNaN(Number(form.samplePriceInr)) || Number(form.samplePriceInr) < 0) {
      setError('Sample price must be a non-negative number.');
      return;
    }
    onSubmit(
      {
        ...form,
        name: form.name.trim(),
        genericName: form.genericName.trim(),
        manufacturer: form.manufacturer.trim() || 'Demo Manufacturer (Fictional)',
        code: form.code.trim() || 'DEM-NEW',
        samplePriceInr: Number(form.samplePriceInr),
      },
      editingMedicine?.id,
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1D19]/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-form-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#DDE7E3] bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#EEF5F2] pb-4">
          <div>
            <p className="text-xs font-medium text-[#9A3412]">
              Demo Admin Form · Session state only
            </p>
            <h2 id="admin-form-title" className="mt-1 text-xl font-semibold text-[#0F1D19]">
              {editingMedicine ? 'Edit Sample Medicine' : 'Add Sample Medicine'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#DDE7E3] text-[#2C3F39] hover:bg-[#F7FAF8]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {error && (
            <p
              role="alert"
              className="rounded-md border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-sm text-[#991B1B]"
            >
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label htmlFor="med-name" className="block text-xs font-semibold text-[#2C3F39]">
                Medicine Name *
              </label>
              <input
                id="med-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., SampleRelief 500 Tablet"
                className="mt-1.5 w-full rounded-md border border-[#C5D4CE] bg-white px-3 py-2 text-sm text-[#0F1D19] focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
              />
            </div>

            <div>
              <label htmlFor="med-code" className="block text-xs font-semibold text-[#2C3F39]">
                Catalogue Code
              </label>
              <input
                id="med-code"
                type="text"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                className="mt-1.5 w-full rounded-md border border-[#C5D4CE] bg-white px-3 py-2 font-mono text-sm text-[#0F1D19] focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="med-generic" className="block text-xs font-semibold text-[#2C3F39]">
                Generic Name / Composition *
              </label>
              <input
                id="med-generic"
                type="text"
                value={form.genericName}
                onChange={(e) => setForm({ ...form, genericName: e.target.value })}
                placeholder="e.g., Paracetamol (Sample Entry)"
                className="mt-1.5 w-full rounded-md border border-[#C5D4CE] bg-white px-3 py-2 text-sm text-[#0F1D19] focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
              />
            </div>

            <div>
              <label htmlFor="med-mfg" className="block text-xs font-semibold text-[#2C3F39]">
                Brand / Manufacturer (Sample)
              </label>
              <input
                id="med-mfg"
                type="text"
                value={form.manufacturer}
                onChange={(e) => setForm({ ...form, manufacturer: e.target.value })}
                className="mt-1.5 w-full rounded-md border border-[#C5D4CE] bg-white px-3 py-2 text-sm text-[#0F1D19] focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="med-cat" className="block text-xs font-semibold text-[#2C3F39]">
                Category
              </label>
              <select
                id="med-cat"
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as MedicineCategory })
                }
                className="mt-1.5 w-full rounded-md border border-[#C5D4CE] bg-white px-3 py-2 text-sm text-[#0F1D19] focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
              >
                {MEDICINE_CATEGORIES.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="med-pack" className="block text-xs font-semibold text-[#2C3F39]">
                Pack Size
              </label>
              <input
                id="med-pack"
                type="text"
                value={form.packSize}
                onChange={(e) => setForm({ ...form, packSize: e.target.value })}
                className="mt-1.5 w-full rounded-md border border-[#C5D4CE] bg-white px-3 py-2 text-sm text-[#0F1D19] focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
              />
            </div>

            <div>
              <label htmlFor="med-price" className="block text-xs font-semibold text-[#2C3F39]">
                Sample Price (INR)
              </label>
              <input
                id="med-price"
                type="number"
                min="0"
                step="0.5"
                value={form.samplePriceInr}
                onChange={(e) =>
                  setForm({ ...form, samplePriceInr: Number(e.target.value) })
                }
                className="mt-1.5 w-full rounded-md border border-[#C5D4CE] bg-white px-3 py-2 font-mono text-sm text-[#0F1D19] tabular-nums focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="med-form" className="block text-xs font-semibold text-[#2C3F39]">
                Dosage Form
              </label>
              <input
                id="med-form"
                type="text"
                value={form.dosageForm}
                onChange={(e) => setForm({ ...form, dosageForm: e.target.value })}
                placeholder="Tablet, Capsule, Syrup, Device..."
                className="mt-1.5 w-full rounded-md border border-[#C5D4CE] bg-white px-3 py-2 text-sm text-[#0F1D19] focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
              />
            </div>

            <div>
              <label htmlFor="med-status" className="block text-xs font-semibold text-[#2C3F39]">
                Sample Availability Status
              </label>
              <select
                id="med-status"
                value={form.availability}
                onChange={(e) =>
                  setForm({ ...form, availability: e.target.value as AvailabilityStatus })
                }
                className="mt-1.5 w-full rounded-md border border-[#C5D4CE] bg-white px-3 py-2 text-sm text-[#0F1D19] focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
              >
                <option value="Available">Available</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="med-storage" className="block text-xs font-semibold text-[#2C3F39]">
              Storage Note
            </label>
            <input
              id="med-storage"
              type="text"
              value={form.storageNote}
              onChange={(e) => setForm({ ...form, storageNote: e.target.value })}
              className="mt-1.5 w-full rounded-md border border-[#C5D4CE] bg-white px-3 py-2 text-sm text-[#0F1D19] focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
            />
          </div>

          <div>
            <label htmlFor="med-desc" className="block text-xs font-semibold text-[#2C3F39]">
              Catalogue Description (No medical advice)
            </label>
            <textarea
              id="med-desc"
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="mt-1.5 w-full rounded-md border border-[#C5D4CE] bg-white px-3 py-2 text-sm text-[#0F1D19] focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 rounded-md border border-[#DDE7E3] bg-[#F7FAF8] px-3.5 py-2.5 text-sm text-[#0F1D19]">
            <input
              type="checkbox"
              checked={form.prescriptionRequired}
              onChange={(e) =>
                setForm({ ...form, prescriptionRequired: e.target.checked })
              }
              className="h-4 w-4 rounded border-[#C5D4CE] text-[#0F5C43] focus:ring-[#0F5C43]"
            />
            <span>Requires a valid doctor prescription (displays Rx notice on catalogue)</span>
          </label>

          <div className="flex items-center justify-end gap-3 border-t border-[#EEF5F2] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[#C5D4CE] bg-white px-4 py-2 text-sm font-medium text-[#2C3F39] hover:bg-[#F7FAF8]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-[#0F5C43] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0B4633]"
            >
              {editingMedicine ? 'Save Demo Changes' : 'Add to Demo Catalogue'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { Info, RotateCcw, Search } from 'lucide-react';
import { MedicineCard } from '../components/MedicineCard';
import { MEDICINE_CATEGORIES } from '../data/pharmacyData';
import type { Medicine, MedicineCategory } from '../types/pharmacy';

interface MedicinesPageProps {
  medicines: Medicine[];
  initialQuery: string;
  initialCategory: string;
  onSelectMedicine: (medicine: Medicine) => void;
}

type CategoryFilter = 'All' | MedicineCategory;
type AvailabilityFilter = 'all' | 'Available' | 'Out of Stock';
type RxFilter = 'all' | 'rx' | 'otc';

export function MedicinesPage({
  medicines,
  initialQuery,
  initialCategory,
  onSelectMedicine,
}: MedicinesPageProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryFilter>(() => {
    const match = MEDICINE_CATEGORIES.find((c) => c.name === initialCategory);
    return match ? match.name : 'All';
  });
  const [availabilityFilter, setAvailabilityFilter] = useState<AvailabilityFilter>('all');
  const [rxFilter, setRxFilter] = useState<RxFilter>('all');

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    const match = MEDICINE_CATEGORIES.find((c) => c.name === initialCategory);
    setCategory(match ? match.name : 'All');
  }, [initialCategory]);

  const filteredMedicines = useMemo(() => {
    const q = query.trim().toLowerCase();
    return medicines.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (availabilityFilter !== 'all' && item.availability !== availabilityFilter) return false;
      if (rxFilter === 'rx' && !item.prescriptionRequired) return false;
      if (rxFilter === 'otc' && item.prescriptionRequired) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.genericName.toLowerCase().includes(q) ||
        item.manufacturer.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [medicines, query, category, availabilityFilter, rxFilter]);

  const hasActiveFilters =
    query.trim() !== '' ||
    category !== 'All' ||
    availabilityFilter !== 'all' ||
    rxFilter !== 'all';

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setAvailabilityFilter('all');
    setRxFilter('all');
  };

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-[#DDE7E3] bg-[#F7FAF8]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-[#0F5C43]">Demonstration Catalogue</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0F1D19] sm:text-4xl">
            Medicine Catalogue
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#516660] sm:text-base">
            Search and browse fictional sample medicine entries by name, generic salt, manufacturer, or category. Online purchasing and checkout are intentionally disabled.
          </p>

          <div className="mt-5 flex items-start gap-2.5 rounded-md border border-[#DDE7E3] bg-white px-4 py-3 text-xs leading-relaxed text-[#516660]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C43]" aria-hidden="true" />
            <span>
              <strong className="font-semibold text-[#0F1D19]">Sample Data Notice:</strong> All product names, prices, and stock indicators below are demonstration placeholders—not verified pricing or real inventory. Items marked “Prescription required” require a valid doctor prescription and no medical recommendations are provided on this site.
            </span>
          </div>
        </div>
      </section>

      {/* Filters & Results */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <label htmlFor="catalogue-search" className="sr-only">
              Search sample medicines
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6D807A]"
              aria-hidden="true"
            />
            <input
              id="catalogue-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by medicine name, generic salt, manufacturer, or code..."
              className="min-h-[44px] w-full rounded-md border border-[#C5D4CE] bg-white pl-10 pr-4 text-sm text-[#0F1D19] placeholder:text-[#6D807A] focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div>
              <label htmlFor="availability-filter" className="sr-only">
                Filter by sample availability
              </label>
              <select
                id="availability-filter"
                value={availabilityFilter}
                onChange={(e) => setAvailabilityFilter(e.target.value as AvailabilityFilter)}
                className="min-h-[44px] rounded-md border border-[#C5D4CE] bg-white px-3 text-sm text-[#0F1D19] focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
              >
                <option value="all">All availability</option>
                <option value="Available">Available (Sample)</option>
                <option value="Out of Stock">Out of Stock (Sample)</option>
              </select>
            </div>

            <div>
              <label htmlFor="rx-filter" className="sr-only">
                Filter by prescription requirement
              </label>
              <select
                id="rx-filter"
                value={rxFilter}
                onChange={(e) => setRxFilter(e.target.value as RxFilter)}
                className="min-h-[44px] rounded-md border border-[#C5D4CE] bg-white px-3 text-sm text-[#0F1D19] focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
              >
                <option value="all">All items (Rx &amp; OTC)</option>
                <option value="rx">Prescription Required (Rx)</option>
                <option value="otc">Non-Prescription Sample</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Segmented Filter Bar */}
        <div
          role="group"
          aria-label="Filter medicines by category"
          className="mt-5 flex flex-wrap items-center gap-1.5 rounded-md bg-[#EEF5F2] p-1.5"
        >
          <button
            type="button"
            onClick={() => setCategory('All')}
            aria-pressed={category === 'All'}
            className={`shrink-0 whitespace-nowrap rounded px-3.5 py-2 text-xs font-semibold transition-colors ${
              category === 'All'
                ? 'bg-[#0F5C43] text-white'
                : 'text-[#2C3F39] hover:bg-white hover:text-[#0F1D19]'
            }`}
          >
            All Categories
          </button>
          {MEDICINE_CATEGORIES.map((cat) => {
            const isActive = category === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setCategory(cat.name)}
                aria-pressed={isActive}
                className={`shrink-0 whitespace-nowrap rounded px-3.5 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[#0F5C43] text-white'
                    : 'text-[#2C3F39] hover:bg-white hover:text-[#0F1D19]'
                }`}
              >
                {cat.shortLabel}
              </button>
            );
          })}
        </div>

        {/* Result Summary */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF5F2] pb-3">
          <p className="text-sm text-[#516660] tabular-nums">
            Showing <span className="font-semibold text-[#0F1D19]">{filteredMedicines.length}</span>{' '}
            of <span className="font-semibold text-[#0F1D19]">{medicines.length}</span> sample entries
            {category !== 'All' && (
              <>
                {' '}
                in <span className="font-medium text-[#0F1D19]">{category}</span>
              </>
            )}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5C43] hover:text-[#083326]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        {/* Grid or Empty State */}
        {filteredMedicines.length === 0 ? (
          <div className="mt-10 rounded-md border border-[#DDE7E3] bg-[#F7FAF8] px-6 py-16 text-center">
            <h2 className="text-lg font-semibold text-[#0F1D19]">
              No sample medicines match your search
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#516660]">
              Try searching a broader generic term such as “Paracetamol”, “ORS”, or “Thermometer”, or clear the active category filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#0F5C43] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0B4633]"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMedicines.map((medicine) => (
              <MedicineCard
                key={medicine.id}
                medicine={medicine}
                onSelect={onSelectMedicine}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

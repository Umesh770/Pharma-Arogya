import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  LayoutDashboard,
  Menu,
  Pencil,
  Pill,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  UserCheck,
  X,
  XCircle,
} from 'lucide-react';
import { AdminMedicineFormModal } from '../components/AdminMedicineFormModal';
import { BrandMark } from '../components/BrandMark';
import { SafeImage } from '../components/SafeImage';
import {
  LICENCE_RECORDS,
  MEDICINE_CATEGORIES,
  PHARMACIST_INFO,
  PHARMACY_PROFILE,
} from '../data/pharmacyData';
import type { MedicineInput } from '../hooks/usePharmacyStore';
import type { Medicine, MedicineCategory } from '../types/pharmacy';

interface AdminPreviewPageProps {
  medicines: Medicine[];
  stats: {
    total: number;
    available: number;
    outOfStock: number;
    prescriptionOnly: number;
  };
  onAddMedicine: (input: MedicineInput) => void;
  onUpdateMedicine: (id: string, input: MedicineInput) => void;
  onToggleAvailability: (id: string) => void;
  onDeleteMedicine: (id: string) => void;
  onResetDemoData: () => void;
  onNavigate: (path: string) => void;
}

type AdminSection = 'overview' | 'inventory' | 'pharmacy' | 'pharmacist';

const SIDEBAR_ITEMS: { id: AdminSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'inventory', label: 'Medicine Inventory', icon: Pill },
  { id: 'pharmacy', label: 'Pharmacy Info', icon: Building2 },
  { id: 'pharmacist', label: 'Pharmacist Info', icon: UserCheck },
];

export function AdminPreviewPage({
  medicines,
  stats,
  onAddMedicine,
  onUpdateMedicine,
  onToggleAvailability,
  onDeleteMedicine,
  onResetDemoData,
  onNavigate,
}: AdminPreviewPageProps) {
  const [activeSection, setActiveSection] = useState<AdminSection>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'All' | MedicineCategory>('All');
  const [stockFilter, setStockFilter] = useState<'all' | 'Available' | 'Out of Stock'>('all');

  const [formOpen, setFormOpen] = useState(false);
  const [editingMedicine, setEditingMedicine] = useState<Medicine | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  const filteredMedicines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return medicines.filter((item) => {
      if (categoryFilter !== 'All' && item.category !== categoryFilter) return false;
      if (stockFilter !== 'all' && item.availability !== stockFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.genericName.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.manufacturer.toLowerCase().includes(q)
      );
    });
  }, [medicines, searchQuery, categoryFilter, stockFilter]);

  const categoryBreakdown = useMemo(() => {
    return MEDICINE_CATEGORIES.map((cat) => {
      const items = medicines.filter((m) => m.category === cat.name);
      const available = items.filter((m) => m.availability === 'Available').length;
      return { name: cat.name, total: items.length, available };
    });
  }, [medicines]);

  const openAddForm = () => {
    setEditingMedicine(null);
    setFormOpen(true);
  };

  const openEditForm = (medicine: Medicine) => {
    setEditingMedicine(medicine);
    setFormOpen(true);
  };

  const handleFormSubmit = (data: MedicineInput, editingId?: string) => {
    if (editingId) {
      onUpdateMedicine(editingId, data);
      showToast(`Updated “${data.name}” in current browser session.`);
    } else {
      onAddMedicine(data);
      showToast(`Added “${data.name}” to current browser session.`);
    }
  };

  const handleConfirmDelete = (medicine: Medicine) => {
    onDeleteMedicine(medicine.id);
    setPendingDeleteId(null);
    showToast(`Removed “${medicine.name}” from current browser session.`);
  };

  const handleReset = () => {
    onResetDemoData();
    setPendingDeleteId(null);
    showToast('Restored default sample catalogue data.');
  };

  const activeLabel =
    SIDEBAR_ITEMS.find((i) => i.id === activeSection)?.label || 'Overview';

  return (
    <div className="flex min-h-screen bg-[#F7FAF8] text-[#0F1D19]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[#DDE7E3] bg-white lg:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-[#EEF5F2] px-5">
          <BrandMark className="h-6 w-6 shrink-0" />
          <span className="truncate font-semibold tracking-tight text-[#0F1D19]">
            {PHARMACY_PROFILE.name}
          </span>
        </div>

        <nav aria-label="Dashboard navigation" className="flex-1 space-y-1 px-3 py-5">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EEF5F2] text-[#0F5C43]'
                    : 'text-[#516660] hover:bg-[#F7FAF8] hover:text-[#0F1D19]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-[#EEF5F2] p-4">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="flex w-full items-center justify-center gap-2 rounded-md border border-[#C5D4CE] bg-white px-3 py-2 text-xs font-semibold text-[#0F1D19] transition-colors hover:bg-[#F7FAF8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Public Website</span>
          </button>
          <p className="mt-3 text-[11px] leading-relaxed text-[#6D807A]">
            Visual demonstration only. No login, backend, or permanent storage.
          </p>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F1D19]/45 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        >
          <aside
            className="flex h-full w-72 max-w-[85vw] flex-col bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-16 items-center justify-between border-b border-[#EEF5F2] px-4">
              <div className="flex items-center gap-2">
                <BrandMark className="h-5 w-5" />
                <span className="text-sm font-semibold text-[#0F1D19]">
                  {PHARMACY_PROFILE.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(false)}
                aria-label="Close dashboard menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#DDE7E3]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 p-3">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileSidebarOpen(false);
                    }}
                    className={`flex min-h-[44px] w-full items-center gap-3 rounded-md px-3 text-left text-sm font-medium ${
                      isActive
                        ? 'bg-[#EEF5F2] text-[#0F5C43]'
                        : 'text-[#516660] hover:bg-[#F7FAF8]'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="border-t border-[#EEF5F2] p-4">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md border border-[#C5D4CE] bg-white px-3 text-xs font-semibold text-[#0F1D19]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Public Website</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#DDE7E3] bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open dashboard menu"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#DDE7E3] text-[#0F1D19] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0 truncate text-sm">
              <span className="font-semibold text-[#9A3412]">DEMO ADMIN DASHBOARD</span>
              <span className="mx-2 text-[#C5D4CE]" aria-hidden="true">/</span>
              <span className="font-medium text-[#0F1D19]">{activeLabel}</span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={handleReset}
              className="hidden items-center gap-1.5 rounded-md border border-[#C5D4CE] bg-white px-3 py-2 text-xs font-medium text-[#2C3F39] transition-colors hover:bg-[#F7FAF8] sm:inline-flex"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Demo Data</span>
            </button>
            <button
              type="button"
              onClick={openAddForm}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-[#0F5C43] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B4633]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Medicine</span>
            </button>
          </div>
        </header>

        {/* Banner Notice */}
        <div className="border-b border-[#F2D5BE] bg-[#FDF6EF] px-4 py-2.5 text-xs text-[#7C2D12] sm:px-6 lg:px-8">
          <strong className="font-semibold">DEMO ADMIN DASHBOARD —</strong> Visual preview only. Changes update local browser state (and immediately reflect in the public Medicine Catalogue during this session) but are <strong>not saved permanently</strong> after refreshing.
        </div>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-6 lg:px-8">
          {toastMessage && (
            <div
              role="status"
              className="mb-6 flex items-center justify-between gap-4 rounded-md border border-[#C5D4CE] bg-[#F1F6F4] px-4 py-3 text-sm text-[#0F1D19]"
            >
              <span>{toastMessage}</span>
              <button
                type="button"
                onClick={() => setToastMessage(null)}
                aria-label="Dismiss notification"
                className="text-xs font-medium text-[#0F5C43] hover:underline"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* OVERVIEW SECTION */}
          {activeSection === 'overview' && (
            <div className="space-y-8">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#0F1D19]">
                  Dashboard Overview
                </h1>
                <p className="mt-1 text-sm text-[#516660]">
                  Snapshot of current sample medicine entries loaded in this browser session.
                </p>
              </div>

              {/* KPI Strip */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-md border border-[#DDE7E3] bg-white p-5">
                  <p className="text-xs font-medium text-[#516660]">Total Sample Medicines</p>
                  <p className="mt-2 font-mono text-3xl font-semibold text-[#0F1D19] tabular-nums">
                    {stats.total}
                  </p>
                  <p className="mt-1 text-xs text-[#6D807A]">Across {MEDICINE_CATEGORIES.length} categories</p>
                </div>

                <div className="rounded-md border border-[#DDE7E3] bg-white p-5">
                  <p className="text-xs font-medium text-[#516660]">Sample Available Stock</p>
                  <p className="mt-2 font-mono text-3xl font-semibold text-[#166534] tabular-nums">
                    {stats.available}
                  </p>
                  <p className="mt-1 text-xs text-[#6D807A]">Marked “Available” in demo</p>
                </div>

                <div className="rounded-md border border-[#DDE7E3] bg-white p-5">
                  <p className="text-xs font-medium text-[#516660]">Sample Out of Stock</p>
                  <p className="mt-2 font-mono text-3xl font-semibold text-[#516660] tabular-nums">
                    {stats.outOfStock}
                  </p>
                  <p className="mt-1 text-xs text-[#6D807A]">Marked unavailable in demo</p>
                </div>

                <div className="rounded-md border border-[#DDE7E3] bg-white p-5">
                  <p className="text-xs font-medium text-[#516660]">Prescription-Only (Rx)</p>
                  <p className="mt-2 font-mono text-3xl font-semibold text-[#9A3412] tabular-nums">
                    {stats.prescriptionOnly}
                  </p>
                  <p className="mt-1 text-xs text-[#6D807A]">Show Rx counter notice</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Category breakdown */}
                <div className="rounded-md border border-[#DDE7E3] bg-white p-6 lg:col-span-5">
                  <h2 className="text-base font-semibold text-[#0F1D19]">
                    Entries by Category
                  </h2>
                  <p className="mt-1 text-xs text-[#6D807A]">
                    Sample distribution across active categories
                  </p>
                  <div className="mt-5 space-y-3.5">
                    {categoryBreakdown.map((row) => {
                      const pct = stats.total > 0 ? (row.total / stats.total) * 100 : 0;
                      return (
                        <div key={row.name}>
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-[#2C3F39]">{row.name}</span>
                            <span className="font-mono text-[#516660] tabular-nums">
                              {row.available}/{row.total} avail.
                            </span>
                          </div>
                          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-sm bg-[#EEF5F2]">
                            <div
                              className="h-full bg-[#0F5C43]"
                              style={{ width: `${Math.max(pct, row.total > 0 ? 6 : 0)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recent table preview */}
                <div className="overflow-hidden rounded-md border border-[#DDE7E3] bg-white lg:col-span-7">
                  <div className="flex items-center justify-between border-b border-[#EEF5F2] px-6 py-4">
                    <div>
                      <h2 className="text-base font-semibold text-[#0F1D19]">
                        Catalogue Sample Preview
                      </h2>
                      <p className="text-xs text-[#6D807A]">
                        Click Edit to test updating an entry live
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveSection('inventory')}
                      className="text-xs font-semibold text-[#0F5C43] hover:underline"
                    >
                      Manage full table
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="border-b border-[#EEF5F2] bg-[#F7FAF8] text-xs font-medium text-[#516660]">
                        <tr>
                          <th className="px-5 py-3">Medicine</th>
                          <th className="px-4 py-3 text-right">Sample Price</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-5 py-3 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EEF5F2]">
                        {medicines.slice(0, 6).map((item) => {
                          const isAvail = item.availability === 'Available';
                          return (
                            <tr key={item.id} className="hover:bg-[#F7FAF8]">
                              <td className="px-5 py-3">
                                <p className="font-medium text-[#0F1D19]">{item.name}</p>
                                <p className="text-xs text-[#6D807A]">{item.category}</p>
                              </td>
                              <td className="px-4 py-3 text-right font-mono text-xs text-[#0F1D19] tabular-nums">
                                ₹{item.samplePriceInr.toFixed(2)}
                              </td>
                              <td className="px-4 py-3 text-xs">
                                <span className={isAvail ? 'text-[#166534]' : 'text-[#516660]'}>
                                  {item.availability}
                                </span>
                              </td>
                              <td className="px-5 py-3 text-right">
                                <button
                                  type="button"
                                  onClick={() => openEditForm(item)}
                                  className="text-xs font-semibold text-[#0F5C43] hover:underline"
                                >
                                  Edit
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* INVENTORY TABLE SECTION */}
          {activeSection === 'inventory' && (
            <div className="space-y-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-[#0F1D19]">
                    Medicine Inventory (Demo)
                  </h1>
                  <p className="mt-1 text-sm text-[#516660]">
                    Add, edit, toggle stock status, or remove sample entries. View the{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('/medicines')}
                      className="font-medium text-[#0F5C43] underline"
                    >
                      public catalogue
                    </button>{' '}
                    to see session changes reflected live.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#C5D4CE] bg-white px-3.5 py-2 text-xs font-medium text-[#2C3F39] hover:bg-[#F7FAF8] sm:hidden"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Demo Data</span>
                </button>
              </div>

              <div className="flex flex-col gap-3 rounded-md border border-[#DDE7E3] bg-white p-4 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6D807A]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter table by name, generic salt, or code..."
                    className="min-h-[40px] w-full rounded-md border border-[#C5D4CE] bg-white pl-9 pr-3 text-sm focus:border-[#0F5C43] focus:outline-none focus:ring-2 focus:ring-[#0F5C43]/20"
                  />
                </div>
                <select
                  aria-label="Filter inventory by category"
                  value={categoryFilter}
                  onChange={(e) =>
                    setCategoryFilter(e.target.value as 'All' | MedicineCategory)
                  }
                  className="min-h-[40px] rounded-md border border-[#C5D4CE] bg-white px-3 text-sm text-[#0F1D19]"
                >
                  <option value="All">All categories</option>
                  {MEDICINE_CATEGORIES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Filter inventory by status"
                  value={stockFilter}
                  onChange={(e) =>
                    setStockFilter(e.target.value as 'all' | 'Available' | 'Out of Stock')
                  }
                  className="min-h-[40px] rounded-md border border-[#C5D4CE] bg-white px-3 text-sm text-[#0F1D19]"
                >
                  <option value="all">All statuses</option>
                  <option value="Available">Available</option>
                  <option value="Out of Stock">Out of Stock</option>
                </select>
              </div>

              <div className="overflow-hidden rounded-md border border-[#DDE7E3] bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[780px] text-left text-sm">
                    <thead className="border-b border-[#DDE7E3] bg-[#F7FAF8] text-xs font-medium text-[#516660]">
                      <tr>
                        <th className="px-4 py-3">Code</th>
                        <th className="px-4 py-3">Medicine &amp; Generic Name</th>
                        <th className="px-4 py-3">Category</th>
                        <th className="px-4 py-3">Type</th>
                        <th className="px-4 py-3 text-right">Sample Price</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EEF5F2]">
                      {filteredMedicines.length === 0 ? (
                        <tr>
                          <td
                            colSpan={7}
                            className="px-4 py-12 text-center text-sm text-[#516660]"
                          >
                            No sample records match your filter.{' '}
                            <button
                              type="button"
                              onClick={() => {
                                setSearchQuery('');
                                setCategoryFilter('All');
                                setStockFilter('all');
                              }}
                              className="font-semibold text-[#0F5C43] underline"
                            >
                              Clear filters
                            </button>
                          </td>
                        </tr>
                      ) : (
                        filteredMedicines.map((item) => {
                          const isAvail = item.availability === 'Available';
                          const isConfirming = pendingDeleteId === item.id;
                          return (
                            <tr key={item.id} className="hover:bg-[#F7FAF8]">
                              <td className="px-4 py-3 font-mono text-xs text-[#516660] tabular-nums">
                                {item.code}
                              </td>
                              <td className="px-4 py-3">
                                <p className="font-medium text-[#0F1D19]">{item.name}</p>
                                <p className="text-xs text-[#6D807A]">
                                  {item.genericName} · {item.packSize}
                                </p>
                              </td>
                              <td className="px-4 py-3 text-xs text-[#2C3F39]">
                                {item.category}
                              </td>
                              <td className="px-4 py-3 text-xs">
                                {item.prescriptionRequired ? (
                                  <span className="font-medium text-[#9A3412]">Rx Required</span>
                                ) : (
                                  <span className="text-[#516660]">General</span>
                                )}
                              </td>
                              <td className="px-4 py-3 text-right font-mono text-xs font-medium text-[#0F1D19] tabular-nums">
                                ₹{item.samplePriceInr.toFixed(2)}
                              </td>
                              <td className="px-4 py-3">
                                <button
                                  type="button"
                                  onClick={() => {
                                    onToggleAvailability(item.id);
                                    showToast(
                                      `Toggled availability for “${item.name}” in current session.`,
                                    );
                                  }}
                                  className={`inline-flex items-center gap-1 text-xs font-medium hover:underline ${
                                    isAvail ? 'text-[#166534]' : 'text-[#516660]'
                                  }`}
                                  title="Click to toggle sample stock status"
                                >
                                  {isAvail ? (
                                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                  ) : (
                                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                  )}
                                  <span>{item.availability}</span>
                                </button>
                              </td>
                              <td className="px-4 py-3 text-right">
                                {isConfirming ? (
                                  <div className="inline-flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => handleConfirmDelete(item)}
                                      className="rounded bg-[#991B1B] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#7F1D1D]"
                                    >
                                      Delete
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setPendingDeleteId(null)}
                                      className="text-xs text-[#516660] hover:underline"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                ) : (
                                  <div className="inline-flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => openEditForm(item)}
                                      aria-label={`Edit ${item.name}`}
                                      className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#DDE7E3] text-[#2C3F39] hover:border-[#0F5C43] hover:text-[#0F5C43]"
                                    >
                                      <Pencil className="h-3.5 w-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setPendingDeleteId(item.id)}
                                      aria-label={`Delete ${item.name}`}
                                      className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#DDE7E3] text-[#516660] hover:border-[#DC2626] hover:text-[#DC2626]"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                )}
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* PHARMACY INFO PREVIEW */}
          {activeSection === 'pharmacy' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#0F1D19]">
                  Pharmacy Information Preview
                </h1>
                <p className="mt-1 text-sm text-[#516660]">
                  Read-only overview of the placeholder business and licence records displayed on the public site.
                </p>
              </div>

              <div className="rounded-md border border-[#DDE7E3] bg-white p-6">
                <h2 className="border-b border-[#EEF5F2] pb-3 text-base font-semibold text-[#0F1D19]">
                  Store Profile (Placeholders)
                </h2>
                <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#6D807A]">Business Name</dt>
                    <dd className="mt-1 font-semibold text-[#0F1D19]">{PHARMACY_PROFILE.name}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6D807A]">Tagline</dt>
                    <dd className="mt-1 text-[#2C3F39]">{PHARMACY_PROFILE.tagline}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6D807A]">Contact Phone</dt>
                    <dd className="mt-1 font-mono text-xs text-[#0F1D19] tabular-nums">
                      {PHARMACY_PROFILE.contact.phoneDisplay}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6D807A]">Contact Email</dt>
                    <dd className="mt-1 break-all text-[#2C3F39]">{PHARMACY_PROFILE.contact.email}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#6D807A]">Registered Premises Address</dt>
                    <dd className="mt-1 text-[#2C3F39]">
                      {PHARMACY_PROFILE.address.line1}, {PHARMACY_PROFILE.address.line2},{' '}
                      {PHARMACY_PROFILE.address.cityState} — {PHARMACY_PROFILE.address.pinCode}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-md border border-[#DDE7E3] bg-white p-6">
                <h2 className="border-b border-[#EEF5F2] pb-3 text-base font-semibold text-[#0F1D19]">
                  Licence Slots Preview
                </h2>
                <div className="mt-4 divide-y divide-[#EEF5F2]">
                  {LICENCE_RECORDS.map((lic) => (
                    <div
                      key={lic.id}
                      className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#0F1D19]">{lic.licenceType}</p>
                        <p className="text-xs text-[#6D807A]">{lic.licenceHolder}</p>
                      </div>
                      <span className="font-mono text-xs text-[#9A3412] tabular-nums">
                        {lic.licenceNumber}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PHARMACIST INFO PREVIEW */}
          {activeSection === 'pharmacist' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-[#0F1D19]">
                  Pharmacist Information Preview
                </h1>
                <p className="mt-1 text-sm text-[#516660]">
                  Preview of the placeholder registered pharmacist profile displayed across the website.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 rounded-md border border-[#DDE7E3] bg-white p-6 md:grid-cols-12">
                <div className="md:col-span-4 lg:col-span-3">
                  <div className="aspect-[3/4] overflow-hidden rounded-md border border-[#DDE7E3] bg-[#EEF5F2]">
                    <SafeImage
                      src={PHARMACIST_INFO.portraitUrl}
                      alt="Placeholder portrait of registered pharmacist"
                      className="h-full w-full object-cover object-top"
                      fallbackLabel="Portrait Placeholder"
                    />
                  </div>
                </div>
                <div className="md:col-span-8 lg:col-span-9">
                  <dl className="divide-y divide-[#EEF5F2]">
                    <div className="py-3">
                      <dt className="text-xs text-[#6D807A]">Name (Placeholder)</dt>
                      <dd className="mt-1 text-base font-semibold text-[#0F1D19]">
                        {PHARMACIST_INFO.name}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-xs text-[#6D807A]">Registration Number (Placeholder)</dt>
                      <dd className="mt-1 font-mono text-sm text-[#9A3412] tabular-nums">
                        {PHARMACIST_INFO.registrationNumber}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-xs text-[#6D807A]">Qualification</dt>
                      <dd className="mt-1 text-sm text-[#2C3F39]">
                        {PHARMACIST_INFO.qualification}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-xs text-[#6D807A]">Consultation Hours</dt>
                      <dd className="mt-1 text-sm text-[#2C3F39] tabular-nums">
                        {PHARMACIST_INFO.consultationHours}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-xs text-[#6D807A]">About Profile Slot</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-[#516660]">
                        {PHARMACIST_INFO.bio}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      <AdminMedicineFormModal
        isOpen={formOpen}
        editingMedicine={editingMedicine}
        onClose={() => setFormOpen(false)}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
}

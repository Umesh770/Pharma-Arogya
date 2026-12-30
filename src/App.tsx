import { useState } from 'react';
import { Footer } from './components/Footer';
import { MedicineDetailModal } from './components/MedicineDetailModal';
import { Navbar } from './components/Navbar';
import { usePharmacyStore } from './hooks/usePharmacyStore';
import { useRouter } from './hooks/useRouter';
import { AboutPage } from './pages/AboutPage';
import { AdminPreviewPage } from './pages/AdminPreviewPage';
import { CompliancePage } from './pages/CompliancePage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { MedicinesPage } from './pages/MedicinesPage';
import type { Medicine } from './types/pharmacy';

export default function App() {
  const { route, searchParams, navigate } = useRouter();
  const {
    medicines,
    stats,
    addMedicine,
    updateMedicine,
    toggleAvailability,
    deleteMedicine,
    resetDemoData,
  } = usePharmacyStore();
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null);

  if (route === '/admin-preview') {
    return (
      <AdminPreviewPage
        medicines={medicines}
        stats={stats}
        onAddMedicine={addMedicine}
        onUpdateMedicine={updateMedicine}
        onToggleAvailability={toggleAvailability}
        onDeleteMedicine={deleteMedicine}
        onResetDemoData={resetDemoData}
        onNavigate={navigate}
      />
    );
  }

  const initialQuery = searchParams.get('q') ?? '';
  const initialCategory = searchParams.get('category') ?? '';

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F1D19]">
      <Navbar currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route === '/' && (
          <HomePage
            medicines={medicines}
            onNavigate={navigate}
            onSelectMedicine={setSelectedMedicine}
          />
        )}
        {route === '/medicines' && (
          <MedicinesPage
            medicines={medicines}
            initialQuery={initialQuery}
            initialCategory={initialCategory}
            onSelectMedicine={setSelectedMedicine}
          />
        )}
        {route === '/about' && <AboutPage onNavigate={navigate} />}
        {route === '/compliance' && <CompliancePage />}
        {route === '/contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigate} />

      <MedicineDetailModal
        medicine={selectedMedicine}
        onClose={() => setSelectedMedicine(null)}
      />
    </div>
  );
}

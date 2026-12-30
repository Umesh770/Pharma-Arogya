import { useCallback, useMemo, useState } from 'react';
import { INITIAL_MEDICINES } from '../data/medicinesData';
import type { AvailabilityStatus, Medicine } from '../types/pharmacy';

export type MedicineInput = Omit<Medicine, 'id'>;

export function usePharmacyStore() {
  const [medicines, setMedicines] = useState<Medicine[]>(INITIAL_MEDICINES);

  const addMedicine = useCallback((input: MedicineInput) => {
    const newId = `med-${Date.now()}`;
    setMedicines((prev) => [{ ...input, id: newId }, ...prev]);
  }, []);

  const updateMedicine = useCallback((id: string, input: MedicineInput) => {
    setMedicines((prev) =>
      prev.map((item) => (item.id === id ? { ...input, id } : item)),
    );
  }, []);

  const toggleAvailability = useCallback((id: string) => {
    setMedicines((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextStatus: AvailabilityStatus =
          item.availability === 'Available' ? 'Out of Stock' : 'Available';
        return { ...item, availability: nextStatus };
      }),
    );
  }, []);

  const deleteMedicine = useCallback((id: string) => {
    setMedicines((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const resetDemoData = useCallback(() => {
    setMedicines(INITIAL_MEDICINES);
  }, []);

  const stats = useMemo(() => {
    const total = medicines.length;
    const available = medicines.filter((m) => m.availability === 'Available').length;
    const outOfStock = total - available;
    const prescriptionOnly = medicines.filter((m) => m.prescriptionRequired).length;
    return { total, available, outOfStock, prescriptionOnly };
  }, [medicines]);

  return {
    medicines,
    stats,
    addMedicine,
    updateMedicine,
    toggleAvailability,
    deleteMedicine,
    resetDemoData,
  };
}

import React, { useEffect, useState } from "react";
import { PawPrint, Pencil, PlusCircle } from "lucide-react";

import LitterForm from "@/components/admin/LitterForm";
import AdminList from "@/components/admin/AdminList";
import { Button } from "@/components/ui/button";

// ✅ Supabase helpers (you just added these!)
import {
  fetchLitters,
  fetchBreedingDogs,
  upsertLitter,
} from "@/lib/supabase/litters";

const LITTER_STATUSES = [
  "Planned",
  "Confirmed Pregnancy",
  "Whelped",
  "Weaning",
  "Ready",
  "Retired",
];

const BLANK_LITTER = {
  sire: "",
  dam: "",
  due_date: "",
  status: "Planned",
  expected_colors: "",
  notes: "",
};

export default function LitterManagementPanel() {
  const [litters, setLitters] = useState([]);
  const [breedingDogs, setBreedingDogs] = useState([]);
  const [editingLitter, setEditingLitter] = useState(null);

  useEffect(() => {
    (async () => {
      const [litterData, dogData] = await Promise.all([
        fetchLitters(),
        fetchBreedingDogs(),
      ]);
      setLitters(litterData);
      setBreedingDogs(dogData);
    })();
  }, []);

  const onLitterChange = (field, value) =>
    setEditingLitter((prev) => ({ ...prev, [field]: value }));

  const onLitterSubmit = async (e) => {
    e.preventDefault();
    const saved = await upsertLitter(editingLitter);
    setLitters((prev) => {
      const idx = prev.findIndex((l) => l.id === saved.id);
      if (idx === -1) return [...prev, saved];
      const clone = [...prev];
      clone[idx] = saved;
      return clone;
    });
    setEditingLitter(null);
  };

  const renderItem = (litter) => (
    <div className="flex justify-between items-center w-full">
      <div>
        <strong>{litter.sire}</strong> × <strong>{litter.dam}</strong>{" "}
        <span className="text-xs text-muted-foreground">
          {litter.due_date
            ? `(${new Date(litter.due_date).toLocaleDateString()})`
            : ""}
        </span>
      </div>
      <Button
        size="icon"
        variant="ghost"
        onClick={() => setEditingLitter(litter)}
      >
        <Pencil className="h-4 w-4" />
      </Button>
    </div>
  );

  const startNew = () => setEditingLitter({ ...BLANK_LITTER });

  return (
    <div className="grid lg:grid-cols-3 gap-8 items-start">
      {/* Left column: form */}
      <div className="lg:col-span-1">
        <div className="card p-6 h-full">
          <h2 className="text-2xl font-serif text-primary mb-4 flex items-center">
            <PawPrint className="mr-3" />
            {editingLitter ? "Manage Litter" : "Add New Litter"}
          </h2>

          {editingLitter ? (
            <LitterForm
              litter={editingLitter}
              breedingDogs={breedingDogs}
              onFieldChange={onLitterChange}
              handleSubmit={onLitterSubmit}
              formTitle={editingLitter?.id ? "Editing Litter" : "Add Litter"}
              submitText={editingLitter?.id ? "Save Changes" : "Add Litter"}
              cancelEdit={() => setEditingLitter(null)}
            />
          ) : (
            <Button onClick={startNew} className="w-full">
              <PlusCircle className="h-4 w-4 mr-2" />
              New Litter
            </Button>
          )}
        </div>
      </div>

      {/* Right column: overview */}
      <div className="lg:col-span-2 card p-6">
        <h2 className="text-2xl font-serif text-primary mb-4">
          Litter Overview
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {LITTER_STATUSES.map((status) => (
            <AdminList
              key={status}
              title={`${status} Litters`}
              items={litters.filter((l) => l.status === status)}
              renderItem={renderItem}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

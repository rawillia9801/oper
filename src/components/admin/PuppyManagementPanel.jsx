/* ------------------------------------------------------------------
   PuppyManagementPanel.jsx  (Admin Dashboard)
------------------------------------------------------------------- */

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Dog, Pencil, PlusCircle } from "lucide-react";

import PuppyForm from "@/components/admin/PuppyForm";
import AdminList from "@/components/admin/AdminList";
import { Button } from "@/components/ui/button";

import {
  fetchPuppies,
  upsertPuppy,
  deletePuppy,
} from "@/lib/supabase/puppies";
import { fetchLitters } from "@/lib/supabase/litters";

/* ------------------------------ component ------------------------------ */
export default function PuppyManagementPanel() {
  /* ---------- state ---------- */
  const [puppies, setPuppies] = useState([]);
  const [litters, setLitters] = useState([]);
  const [editingPuppy, setEditingPuppy] = useState(null);
  const [loading, setLoading] = useState({ puppies: true, litters: true });

  /* ---------- initial load ---------- */
  useEffect(() => {
    (async () => {
      const [puppyData, litterData] = await Promise.all([
        fetchPuppies(),
        fetchLitters(),
      ]);
      setPuppies(puppyData);
      setLitters(litterData);
      setLoading({ puppies: false, litters: false });
    })();
  }, []);

  /* ---------- form helpers ---------- */
  const onPuppyChange = (field, value) =>
    setEditingPuppy((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const saved = await upsertPuppy(editingPuppy);

    setPuppies((prev) => {
      const idx = prev.findIndex((p) => p.id === saved.id);
      if (idx === -1) return [...prev, saved];
      const clone = [...prev];
      clone[idx] = saved;
      return clone;
    });

    setEditingPuppy(null);
  };

  /* ---------- renderItem for AdminList ---------- */
  const renderItem = (pup) => (
    <div className="flex justify-between items-center w-full">
      <span>{pup.name}</span>
      <Button
        size="icon"
        variant="ghost"
        onClick={() => setEditingPuppy(pup)}
      >
        <Pencil className="h-4 w-4" />
      </Button>
    </div>
  );

  /* ---------- blank puppy template ---------- */
  const BLANK_PUPPY = {
    name: "",
    gender: "",
    dob: "",
    color: "",
    registry: "",
    coat_type: "",
    price: 0,
    status: "Available",
    litter_id: "",
    image_url: "",
    description: "",
    notes: "",
  };

  /* ---------- JSX ---------- */
  return (
    <div className="grid lg:grid-cols-3 gap-8 items-start">
      {/* ---------- left: form ---------- */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="lg:col-span-2"
      >
        <div className="card p-6 h-full">
          <h2 className="text-2xl font-serif text-primary mb-4 flex items-center">
            <Dog className="mr-3" />
            Manage Puppies
          </h2>

          {editingPuppy ? (
            <PuppyForm
              puppy={editingPuppy}
              onFieldChange={onPuppyChange}
              handleSubmit={handleSubmit}
              bornLitters={litters.filter((l) => l.status === "Whelped")}
              formTitle={
                editingPuppy.id
                  ? `Editing ${editingPuppy.name}`
                  : "Add New Puppy"
              }
              submitText={editingPuppy.id ? "Save Changes" : "Add Puppy"}
              cancelEdit={() => setEditingPuppy(null)}
            />
          ) : (
            <Button
              onClick={() => setEditingPuppy({ ...BLANK_PUPPY })}
              className="w-full"
            >
              <PlusCircle className="h-4 w-4 mr-2" />
              Add New Puppy
            </Button>
          )}
        </div>
      </motion.div>

      {/* ---------- right: available / adopted lists ---------- */}
      <div className="space-y-6">
        <AdminList
          title="Available Puppies"
          items={puppies.filter((p) => p.status === "Available")}
          loading={loading.puppies}
          renderItem={renderItem}
        />
        <AdminList
          title="Adopted Puppies"
          items={puppies.filter((p) => p.status === "Adopted")}
          loading={loading.puppies}
          renderItem={renderItem}
        />
      </div>
    </div>
  );
}

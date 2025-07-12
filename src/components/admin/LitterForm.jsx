import React from "react";
import { PlusCircle, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const LITTER_STATUSES = [
  "Planned",
  "Confirmed Pregnancy",
  "Whelped",
  "Weaning",
  "Ready",
  "Retired",
];

export default function LitterForm({
  litter,
  onFieldChange,
  breedingDogs = [],
  handleSubmit,
  formTitle = "Add Litter",
  submitText = "Save",
  cancelEdit,
}) {
  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 p-4 border rounded-lg bg-accent/10 mb-6"
    >
      <h3 className="text-lg font-serif text-primary flex items-center">
        <PlusCircle className="mr-2" />
        {formTitle}
      </h3>

      {/* Main grid */}
      <div className="grid sm:grid-cols-2 gap-4">
        {/* Sire */}
        <DogSelect
          id="sire"
          label="Sire"
          value={litter.sire}
          dogs={breedingDogs.filter((d) => d.sex === "Male")}
          onChange={(v) => onFieldChange("sire", v)}
        />

        {/* Dam */}
        <DogSelect
          id="dam"
          label="Dam"
          value={litter.dam}
          dogs={breedingDogs.filter((d) => d.sex === "Female")}
          onChange={(v) => onFieldChange("dam", v)}
        />

        {/* Due / Whelp date */}
        <FormInput
          id="due_date"
          type="date"
          label="Due / Whelp Date"
          value={litter.due_date}
          onChange={(v) => onFieldChange("due_date", v)}
        />

        {/* Litter status */}
        <FormSelect
          id="status"
          label="Status"
          value={litter.status}
          options={LITTER_STATUSES}
          onChange={(v) => onFieldChange("status", v)}
        />
      </div>

      {/* Expected colors */}
      <FormInput
        id="expected_colors"
        label="Expected Colors (comma-separated)"
        value={
          Array.isArray(litter.expected_colors)
            ? litter.expected_colors.join(", ")
            : litter.expected_colors
        }
        onChange={(v) => onFieldChange("expected_colors", v)}
      />

      {/* Notes */}
      <FormTextarea
        id="notes"
        label="Internal Notes"
        value={litter.notes}
        onChange={(v) => onFieldChange("notes", v)}
      />

      {/* Buttons */}
      <div className="flex gap-2 pt-2">
        <Button type="submit" className="w-full btn-primary">
          <Save className="h-4 w-4 mr-2" />
          {submitText}
        </Button>
        {cancelEdit && (
          <Button
            type="button"
            variant="outline"
            className="w-full"
            onClick={cancelEdit}
          >
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}

/* ---------- Shared field helpers ---------- */
const FormInput = ({ id, label, type = "text", value, onChange }) => (
  <div>
    <Label htmlFor={id}>{label}</Label>
    <Input
      id={id}
      type={type}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

const FormTextarea = ({ id, label, value, onChange }) => (
  <div>
    <Label htmlFor={id}>{label}</Label>
    <Textarea
      id={id}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

const FormSelect = ({ id, label, value, options, onChange }) => (
  <div>
    <Label htmlFor={id}>{label}</Label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder="Select" />
      </SelectTrigger>
      <SelectContent>
        {options.map((opt) => (
          <SelectItem key={opt} value={opt}>
            {opt}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);

const DogSelect = ({ id, label, value, dogs, onChange }) => (
  <div>
    <Label htmlFor={id}>{label}</Label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder={`Select ${label}`} />
      </SelectTrigger>
      <SelectContent>
        {dogs.map((d) => (
          <SelectItem key={d.id} value={d.name}>
            {d.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);

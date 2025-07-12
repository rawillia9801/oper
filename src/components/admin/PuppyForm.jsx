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

const REGISTRY_OPTIONS = ["AKC", "CKC", "ACA", "None"];
const COAT_TYPE_OPTIONS = [
  "Short Coat (Smooth)",
  "Long Coat",
  "Medium / Plush",
];
const STATUS_OPTIONS = [
  "Available",
  "Reserved – Deposit",
  "Pending",
  "Hold",
  "Adopted",
];

export default function PuppyForm({
  puppy,
  onFieldChange,
  handleSubmit,
  bornLitters = [],
  formTitle = "Add Puppy",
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

      {/* ---------- Main grid ---------- */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Name */}
        <FormInput
          id="puppyName"
          label="Name"
          value={puppy.name}
          onChange={(v) => onFieldChange("name", v)}
        />

        {/* Gender */}
        <FormSelect
          id="puppyGender"
          label="Gender"
          value={puppy.gender}
          options={["Male", "Female"]}
          onChange={(v) => onFieldChange("gender", v)}
        />

        {/* DOB */}
        <FormInput
          id="puppyDob"
          type="date"
          label="Date of Birth"
          value={puppy.dob}
          onChange={(v) => onFieldChange("dob", v)}
        />

        {/* Color */}
        <FormInput
          id="puppyColor"
          label="Color / Pattern"
          value={puppy.color}
          onChange={(v) => onFieldChange("color", v)}
        />

        {/* Registry */}
        <FormSelect
          id="puppyRegistry"
          label="Registry"
          placeholder="Choose registry"
          value={puppy.registry}
          options={REGISTRY_OPTIONS}
          onChange={(v) => onFieldChange("registry", v)}
        />

        {/* Coat */}
        <FormSelect
          id="puppyCoat"
          label="Coat Type"
          placeholder="Choose coat"
          value={puppy.coat_type}
          options={COAT_TYPE_OPTIONS}
          onChange={(v) => onFieldChange("coat_type", v)}
        />

        {/* Price */}
        <FormInput
          id="puppyPrice"
          type="number"
          label="Price (US$)"
          min="0"
          step="50"
          value={puppy.price}
          onChange={(v) => onFieldChange("price", v)}
        />

        {/* Status */}
        <FormSelect
          id="puppyStatus"
          label="Status"
          value={puppy.status}
          options={STATUS_OPTIONS}
          onChange={(v) => onFieldChange("status", v)}
        />

        {/* Litter link */}
        <FormSelect
          id="puppyLitter"
          label="Litter"
          placeholder="Assign litter"
          value={puppy.litter_id}
          options={bornLitters.map((l) => ({
            value: l.id,
            label: `${l.sire} × ${l.dam}`,
          }))}
          noneLabel="Unassigned"
          onChange={(v) => onFieldChange("litter_id", v)}
        />
      </div>

      {/* Image URL */}
      <FormInput
        id="puppyImageUrl"
        label="Image URL"
        value={puppy.image_url}
        onChange={(v) => onFieldChange("image_url", v)}
      />

      {/* Description & notes */}
      <FormTextarea
        id="puppyDesc"
        label="Public Description"
        value={puppy.description}
        onChange={(v) => onFieldChange("description", v)}
      />
      <FormTextarea
        id="puppyNotes"
        label="Internal Notes"
        value={puppy.notes}
        onChange={(v) => onFieldChange("notes", v)}
      />

      {/* Action buttons */}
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

/* ---------- Small helper components to keep things DRY ---------- */
const FormInput = ({
  id,
  label,
  type = "text",
  value,
  onChange,
  ...rest
}) => (
  <div>
    <Label htmlFor={id}>{label}</Label>
    <Input
      id={id}
      type={type}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value)}
      {...rest}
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

const FormSelect = ({
  id,
  label,
  value,
  options = [],
  placeholder,
  noneLabel,
  onChange,
}) => (
  <div>
    <Label htmlFor={id}>{label}</Label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {noneLabel && <SelectItem value="">{noneLabel}</SelectItem>}
        {options.map((opt) =>
          typeof opt === "string" ? (
            <SelectItem key={opt} value={opt}>
              {opt}
            </SelectItem>
          ) : (
            <SelectItem key={opt.value} value={opt.value}>
              {opt.label}
            </SelectItem>
          )
        )}
      </SelectContent>
    </Select>
  </div>
);

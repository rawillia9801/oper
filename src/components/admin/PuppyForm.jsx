import React from 'react';
import { PlusCircle, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const PuppyForm = ({ puppy, onFieldChange, handleSubmit, bornLitters, formTitle, submitText, cancelEdit }) => {
  const registryOptions = ["ACA", "CKC", "AKC"];
  const coatTypeOptions = ["Short Coat", "Long Coat"];

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded-lg bg-accent/10 mb-6">
      <h3 className="text-lg font-serif text-primary flex items-center"><PlusCircle className="mr-2" /> {formTitle}</h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div><Label htmlFor="puppyName">Name</Label><Input id="puppyName" value={puppy.name} onChange={e => onFieldChange('name', e.target.value)} /></div>
        <div><Label htmlFor="puppyGender">Gender</Label><Select onValueChange={(v) => onFieldChange('gender', v)} value={puppy.gender}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem></SelectContent></Select></div>
        <div><Label htmlFor="puppyDob">Date of Birth</Label><Input id="puppyDob" type="date" value={puppy.dob} onChange={e => onFieldChange('dob', e.target.value)} /></div>
        <div><Label htmlFor="puppyColor">Color</Label><Input id="puppyColor" value={puppy.color} onChange={e => onFieldChange('color', e.target.value)} /></div>
        <div><Label htmlFor="puppyRegistry">Registry</Label><Select onValueChange={(v) => onFieldChange('registry', v)} value={puppy.registry}><SelectTrigger><SelectValue placeholder="Select Registry" /></SelectTrigger><SelectContent>{registryOptions.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}</SelectContent></Select></div>
        <div><Label htmlFor="puppyCoatType">Coat Type</Label><Select onValueChange={(v) => onFieldChange('coat_type', v)} value={puppy.coat_type}><SelectTrigger><SelectValue placeholder="Select Coat Type" /></SelectTrigger><SelectContent>{coatTypeOptions.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}</SelectContent></Select></div>
        <div><Label htmlFor="puppyPrice">Price</Label><Input id="puppyPrice" type="number" value={puppy.price} onChange={e => onFieldChange('price', e.target.value)} /></div>
        <div><Label htmlFor="puppyStatus">Status</Label><Select onValueChange={(v) => onFieldChange('status', v)} value={puppy.status}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="Available">Available</SelectItem><SelectItem value="Adopted">Adopted</SelectItem></SelectContent></Select></div>
        <div className="lg:col-span-1"><Label htmlFor="puppyLitter">Litter</Label><Select onValueChange={(v) => onFieldChange('litter_id', v)} value={puppy.litter_id}><SelectTrigger><SelectValue placeholder="Assign to litter"/></SelectTrigger><SelectContent><SelectItem value={null}>None</SelectItem>{bornLitters.map(l => <SelectItem key={l.id} value={l.id}>{l.sire} & {l.dam}</SelectItem>)}</SelectContent></Select></div>
      </div>
      <div><Label htmlFor="puppyImageUrl">Image URL</Label><Input id="puppyImageUrl" value={puppy.image_url} onChange={e => onFieldChange('image_url', e.target.value)} /></div>
      <div><Label htmlFor="puppyDesc">Description</Label><Textarea id="puppyDesc" value={puppy.description} onChange={e => onFieldChange('description', e.target.value)} /></div>
      <div><Label htmlFor="puppyNotes">Notes (Internal)</Label><Textarea id="puppyNotes" value={puppy.notes} onChange={e => onFieldChange('notes', e.target.value)} /></div>
      <div className="flex gap-2 pt-2">
        <Button type="submit" className="w-full btn-primary"><Save className="mr-2 h-4 w-4" />{submitText}</Button>
        {submitText.includes('Changes') && <Button type="button" variant="outline" className="w-full" onClick={cancelEdit}><X className="mr-2 h-4 w-4" />Cancel</Button>}
      </div>
    </form>
  );
};

export default PuppyForm;
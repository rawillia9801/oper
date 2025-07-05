import React from 'react';
import { PlusCircle, Trash2, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from '@/components/ui/checkbox';

const DogForm = ({ dogData, setDogData, handleSubmit, formTitle, submitText, cancelAction }) => {
  const coatTypeOptions = ["Short Coat", "Long Coat"];
  const registryOptions = ["ACA", "CKC", "AKC"];

  const handleFieldChange = (field, value) => {
    setDogData(prev => ({ ...prev, [field]: value }));
  };

  const handleRegistrationChange = (index, field, value) => {
    const newRegistrations = [...(dogData.registrations || [])];
    newRegistrations[index] = { ...newRegistrations[index], [field]: value };
    setDogData(prev => ({ ...prev, registrations: newRegistrations }));
  };
  
  const addRegistration = () => {
    const newRegistrations = [...(dogData.registrations || []), { name: '', number: '' }];
    setDogData(prev => ({ ...prev, registrations: newRegistrations }));
  };

  const removeRegistration = (index) => {
    const newRegistrations = [...(dogData.registrations || [])];
    newRegistrations.splice(index, 1);
    setDogData(prev => ({ ...prev, registrations: newRegistrations }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded-lg bg-accent/10 mb-6">
      <h3 className="text-lg font-serif text-primary flex items-center">{formTitle}</h3>
      <div className="grid sm:grid-cols-2 gap-4">
        <div><Label htmlFor="dogName">Name</Label><Input id="dogName" value={dogData.name} onChange={e => handleFieldChange('name', e.target.value)} /></div>
        <div><Label htmlFor="dogGender">Gender</Label><Select onValueChange={(v) => handleFieldChange('gender', v)} value={dogData.gender}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem></SelectContent></Select></div>
        <div><Label htmlFor="dogColor">Color</Label><Input id="dogColor" value={dogData.color} onChange={e => handleFieldChange('color', e.target.value)} /></div>
        <div className="sm:col-span-2"><Label htmlFor="dogCoatType">Coat Type</Label><Select onValueChange={(v) => handleFieldChange('coat_type', v)} value={dogData.coat_type}><SelectTrigger><SelectValue placeholder="Select Coat Type" /></SelectTrigger><SelectContent>{coatTypeOptions.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}</SelectContent></Select></div>
      </div>
      <div><Label htmlFor="dogImageUrl">Image URL</Label><Input id="dogImageUrl" value={dogData.image_url} onChange={e => handleFieldChange('image_url', e.target.value)} /></div>
      <div><Label htmlFor="dogDesc">Description</Label><Textarea id="dogDesc" value={dogData.description} onChange={e => handleFieldChange('description', e.target.value)} /></div>
      
      <div className="space-y-3 pt-2">
        <Label>Registrations</Label>
        {(dogData.registrations || []).map((reg, index) => (
          <div key={index} className="flex items-end gap-2 p-2 border rounded-md bg-white/50">
            <div className="flex-1"><Label className="text-xs">Registry</Label><Select value={reg.name} onValueChange={(v) => handleRegistrationChange(index, 'name', v)}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent>{registryOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent></Select></div>
            <div className="flex-1"><Label className="text-xs">Number</Label><Input value={reg.number} onChange={e => handleRegistrationChange(index, 'number', e.target.value)} /></div>
            <Button type="button" size="icon" variant="destructive" className="h-9 w-9" onClick={() => removeRegistration(index)}><Trash2 size={16}/></Button>
          </div>
        ))}
        <Button type="button" variant="outline" className="w-full" onClick={addRegistration}><PlusCircle size={16} className="mr-2"/>Add Registration</Button>
      </div>

      <div className="flex items-center space-x-2 pt-4">
        <Checkbox id="is_stud" checked={dogData.is_stud || false} onCheckedChange={(checked) => handleFieldChange('is_stud', checked)} />
        <Label htmlFor="is_stud">Make this dog available for Stud Services</Label>
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="submit" className="w-full btn-primary"><Save className="mr-2 h-4 w-4" />{submitText}</Button>
        {cancelAction && <Button type="button" variant="outline" className="w-full" onClick={cancelAction}><X className="mr-2 h-4 w-4" />Cancel</Button>}
      </div>
    </form>
  );
};

export default DogForm;
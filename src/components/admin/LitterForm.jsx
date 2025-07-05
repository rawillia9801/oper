import React from 'react';
import { PlusCircle, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const LitterForm = ({ litter, onFieldChange, handleSubmit, breedingDogs, formTitle, submitText, cancelEdit }) => (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded-lg bg-accent/10 mb-6">
        <h3 className="text-lg font-serif text-primary flex items-center"><PlusCircle className="mr-2" /> {formTitle}</h3>
        <div className="grid sm:grid-cols-2 gap-4">
            <div><Label htmlFor="sire">Sire</Label><Select onValueChange={(v) => onFieldChange('sire', v)} value={litter.sire}><SelectTrigger><SelectValue placeholder="Select Sire" /></SelectTrigger><SelectContent>{breedingDogs.map(d => <SelectItem key={d.id} value={d.name}>{d.name}</SelectItem>)}</SelectContent></Select></div>
            <div><Label htmlFor="dam">Dam</Label><Select onValueChange={(v) => onFieldChange('dam', v)} value={litter.dam}><SelectTrigger><SelectValue placeholder="Select Dam" /></SelectTrigger><SelectContent>{breedingDogs.map(d => <SelectItem key={d.id} value={d.name}>{d.name}</SelectItem>)}</SelectContent></Select></div>
            <div><Label htmlFor="litterDueDate">Due Date</Label><Input id="litterDueDate" type="date" value={litter.due_date} onChange={e => onFieldChange('due_date', e.target.value)} /></div>
            <div><Label htmlFor="litterStatus">Status</Label><Select onValueChange={(v) => onFieldChange('status', v)} value={litter.status}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Planned">Planned</SelectItem><SelectItem value="Upcoming">Upcoming</SelectItem><SelectItem value="Current">Current</SelectItem><SelectItem value="Born">Born</SelectItem></SelectContent></Select></div>
        </div>
        <div><Label htmlFor="expectedColors">Expected Colors (comma-separated)</Label><Input id="expectedColors" value={Array.isArray(litter.expected_colors) ? litter.expected_colors.join(', ') : litter.expected_colors} onChange={e => onFieldChange('expected_colors', e.target.value)} /></div>
        <div><Label htmlFor="litterNotes">Notes</Label><Textarea id="litterNotes" value={litter.notes} onChange={e => onFieldChange('notes', e.target.value)} /></div>
        <div className="flex gap-2 pt-2">
            <Button type="submit" className="w-full btn-primary"><Save className="mr-2 h-4 w-4" />{submitText}</Button>
            {submitText.includes('Changes') && <Button type="button" variant="outline" className="w-full" onClick={cancelEdit}><X className="mr-2 h-4 w-4" />Cancel</Button>}
        </div>
    </form>
);

export default LitterForm;
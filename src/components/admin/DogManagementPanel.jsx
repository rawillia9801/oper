import React, { useState } from 'react';
import { Heart, List, Loader2, Edit, Trash2, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DogForm from '@/components/admin/DogForm';

const DogManagementPanel = ({ 
    breedingDogs, 
    handleDogSubmit, 
    handleDogUpdate, 
    deleteItem, 
    setBreedingDogs,
    loading 
}) => {
    const [editingDog, setEditingDog] = useState(null);
    const [newDog, setNewDog] = useState({ name: '', gender: 'Male', color: '', coat_type: 'Short Coat', description: '', image_url: '', registrations: [] });

    const onDogSubmit = (e) => {
        e.preventDefault();
        handleDogSubmit(newDog).then(() => {
            setNewDog({ name: '', gender: 'Male', color: '', coat_type: 'Short Coat', description: '', image_url: '', registrations: [] });
        });
    };

    const onDogUpdate = (e) => {
        e.preventDefault();
        handleDogUpdate(editingDog).then(() => {
            setEditingDog(null);
        });
    };

    return (
        <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="card p-6 h-full">
                <h2 className="text-2xl font-serif text-primary mb-4 flex items-center"><Heart className="mr-3" /> Manage Our Dogs</h2>
                {editingDog ? (
                    <DogForm
                        dogData={editingDog}
                        setDogData={setEditingDog}
                        handleSubmit={onDogUpdate}
                        formTitle={<><Edit className="mr-2" /> Edit {editingDog.name}</>}
                        submitText="Save Changes"
                        cancelAction={() => setEditingDog(null)}
                    />
                ) : (
                    <DogForm 
                        dogData={newDog}
                        setDogData={setNewDog}
                        handleSubmit={onDogSubmit}
                        formTitle={<><PlusCircle className="mr-2" /> Add New Dog</>}
                        submitText="Add Dog"
                    />
                )}
            </div>
            <div className="card p-6">
                <h3 className="text-lg font-serif text-primary mb-2 flex items-center"><List className="mr-2" /> Current Dogs ({breedingDogs.length})</h3>
                {loading ? <Loader2 className="animate-spin" /> : (
                <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                    {breedingDogs.map(dog => (
                        <div key={dog.id} className="flex items-center justify-between p-3 bg-white rounded-md shadow-sm">
                            <p className="font-semibold text-text-primary">{dog.name}</p>
                            <div className="flex items-center gap-1">
                                <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => setEditingDog(dog)}><Edit className="h-4 w-4" /></Button>
                                <Button size="icon" variant="destructive" className="h-8 w-8" onClick={() => deleteItem('breeding_dogs', dog.id, setBreedingDogs)}><Trash2 className="h-4 w-4" /></Button>
                            </div>
                        </div>
                    ))}
                </div>
                )}
            </div>
        </div>
    );
};

export default DogManagementPanel;
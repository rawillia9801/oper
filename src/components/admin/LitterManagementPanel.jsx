import React from 'react';
import { PawPrint } from 'lucide-react';
import LitterForm from '@/components/admin/LitterForm';
import AdminList from '@/components/admin/AdminList';

const LitterManagementPanel = ({ litters, breedingDogs, editingLitter, setEditingLitter, newLitter, onLitterChange, onLitterSubmit, renderItem }) => {
    const litterStatuses = ['Planned', 'Upcoming', 'Current', 'Born'];
    return (
        <div className="grid lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1">
                <div className="card p-6 h-full">
                    <h2 className="text-2xl font-serif text-primary mb-4 flex items-center"><PawPrint className="mr-3" /> Manage Litters</h2>
                    <LitterForm
                        litter={editingLitter || newLitter}
                        onFieldChange={onLitterChange}
                        handleSubmit={onLitterSubmit}
                        breedingDogs={breedingDogs}
                        formTitle={editingLitter ? `Editing Litter` : 'Add New Litter'}
                        submitText={editingLitter ? 'Save Changes' : 'Add Litter'}
                        cancelEdit={() => setEditingLitter(null)}
                    />
                </div>
            </div>
            <div className="lg:col-span-2 card p-6">
                <h2 className="text-2xl font-serif text-primary mb-4">Litter Overview</h2>
                <div className="grid md:grid-cols-2 gap-6">
                    {litterStatuses.map(status => (
                        <AdminList 
                            key={status}
                            title={`${status} Litters`}
                            items={litters.filter(l => l.status === status)}
                            renderItem={item => renderItem(item, 'litter')}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default LitterManagementPanel;
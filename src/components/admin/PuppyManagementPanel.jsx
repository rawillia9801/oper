import React from 'react';
import { motion } from 'framer-motion';
import { Dog } from 'lucide-react';
import PuppyForm from '@/components/admin/PuppyForm';
import AdminList from '@/components/admin/AdminList';

const PuppyManagementPanel = ({ puppies, litters, editingPuppy, setEditingPuppy, newPuppy, onPuppyChange, onPuppySubmit, loading, renderItem }) => {
    return (
        <div className="grid lg:grid-cols-3 gap-8 items-start">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2">
                <div className="card p-6 h-full">
                    <h2 className="text-2xl font-serif text-primary mb-4 flex items-center"><Dog className="mr-3" /> Manage Puppies</h2>
                    <PuppyForm 
                        puppy={editingPuppy || newPuppy} 
                        onFieldChange={onPuppyChange}
                        handleSubmit={onPuppySubmit}
                        bornLitters={litters.filter(l => l.status === 'Born')}
                        formTitle={editingPuppy ? `Editing ${editingPuppy.name}` : 'Add New Puppy'}
                        submitText={editingPuppy ? 'Save Changes' : 'Add Puppy'}
                        cancelEdit={() => setEditingPuppy(null)}
                    />
                </div>
            </motion.div>
            <div className="space-y-6">
                <AdminList title="Available Puppies" items={puppies.filter(p => p.status === 'Available')} loading={loading.puppies} renderItem={item => renderItem(item, 'puppy')} />
                <AdminList title="Adopted Puppies" items={puppies.filter(p => p.status === 'Adopted')} loading={loading.puppies} renderItem={item => renderItem(item, 'puppy')} />
            </div>
        </div>
    );
};

export default PuppyManagementPanel;
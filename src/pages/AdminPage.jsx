import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DogManagementPanel from '@/components/admin/DogManagementPanel';
import PuppyManagementPanel from '@/components/admin/PuppyManagementPanel';
import LitterManagementPanel from '@/components/admin/LitterManagementPanel';
import CustomPagesPanel from '@/components/admin/CustomPagesPanel';
import SiteContentManager from '@/components/admin/SiteContentManager';
import PortalSyncPanel from '@/components/admin/PortalSyncPanel';
import PortalSyncDebug from '@/components/admin/PortalSyncDebug';
import { Helmet } from 'react-helmet';
import { Loader2 } from 'lucide-react';

const AdminPage = () => {
  const { toast } = useToast();
  
  const [breedingDogs, setBreedingDogs] = useState([]);
  const [puppies, setPuppies] = useState([]);
  const [litters, setLitters] = useState([]);
  
  const [editingDog, setEditingDog] = useState(null);
  const [newDog, setNewDog] = useState({ name: '', gender: 'Male', color: '', coat_type: 'Short Coat', description: '', image_url: '', registrations: [], is_stud: false });
  
  const [editingPuppy, setEditingPuppy] = useState(null);
  const [newPuppy, setNewPuppy] = useState({ name: '', gender: 'Male', dob: '', color: '', price: 0, status: 'Available', description: '', notes: '', image_url: '', registry: 'ACA', litter_id: null, coat_type: 'Short Coat' });

  const [editingLitter, setEditingLitter] = useState(null);
  const [newLitter, setNewLitter] = useState({ sire: '', dam: '', due_date: '', status: 'Planned', expected_colors: [], notes: '' });

  const [portalStatus, setPortalStatus] = useState({ loading: true, configured: false });
  const [debugData, setDebugData] = useState(null);
  const [loading, setLoading] = useState({ dogs: true, puppies: true, litters: true });

  const fetchData = useCallback(async (table, setter, loadingKey) => {
    setLoading(prev => ({ ...prev, [loadingKey]: true }));
    const { data, error } = await supabase.from(table).select('*').order('created_at', { ascending: false });
    if (error) {
      toast({ variant: 'destructive', title: `Error fetching ${table}`, description: error.message });
    } else {
      setter(data);
    }
    setLoading(prev => ({ ...prev, [loadingKey]: false }));
  }, [toast]);

  useEffect(() => {
    const checkPortalStatus = async () => {
      try {
        const { data, error } = await supabase.functions.invoke('get-portal-status');
        if (error) throw error;
        setPortalStatus({ loading: false, configured: data.configured });
      } catch (error) {
        console.error("Error checking portal status:", error);
        setPortalStatus({ loading: false, configured: false });
      }
    };

    fetchData('breeding_dogs', setBreedingDogs, 'dogs');
    fetchData('puppies', setPuppies, 'puppies');
    fetchData('litters', setLitters, 'litters');
    checkPortalStatus();
  }, [fetchData]);

  const handleDogSubmit = async (dogData) => {
    const { error } = await supabase.from('breeding_dogs').upsert(dogData);
    if(error) {
        toast({ title: 'Error saving dog', description: error.message, variant: 'destructive' });
    } else {
        toast({ title: 'Success!', description: `Dog ${dogData.id ? 'updated' : 'added'} successfully.` });
        fetchData('breeding_dogs', setBreedingDogs, 'dogs');
        return true;
    }
    return false;
  };
  
  const handlePuppySubmit = async (e) => {
    e.preventDefault();
    const dataToSubmit = editingPuppy || newPuppy;
    const { id, ...puppyData } = dataToSubmit;
    
    const response = id
      ? await supabase.from('puppies').update(puppyData).eq('id', id).select().single()
      : await supabase.from('puppies').insert(puppyData).select().single();

    if (response.error) {
      toast({ variant: 'destructive', title: 'Error saving puppy', description: response.error.message });
    } else {
      const savedPuppy = response.data;
      toast({ title: 'Success!', description: `Puppy ${id ? 'updated' : 'added'} successfully.` });
      setEditingPuppy(null);
      setNewPuppy({ name: '', gender: 'Male', dob: '', color: '', price: 0, status: 'Available', description: '', notes: '', image_url: '', registry: 'ACA', litter_id: null, coat_type: 'Short Coat' });
      fetchData('puppies', setPuppies, 'puppies');

      if (!id && portalStatus.configured) {
        const portalPayload = { ...savedPuppy, source_website_id: savedPuppy.id };
        setDebugData(portalPayload);
        try {
          const { error: syncError } = await supabase.functions.invoke('sync-puppy-to-portal', { body: { puppy: portalPayload } });
          if (syncError) throw syncError;
          toast({ title: 'Portal Sync Success', description: 'Puppy successfully synced to portal.' });
        } catch (e) {
          let errorMessage = e.message;
          if (e.context && e.context.json) {
            errorMessage = `${e.context.json.error} Details: ${e.context.json.details || 'N/A'}`;
          }
          toast({ variant: 'destructive', title: 'Portal Sync Failed', description: `Puppy saved here, but failed to sync. Error: ${errorMessage}`, duration: 10000 });
        }
      }
    }
  };

  const handleLitterSubmit = async (e) => {
    e.preventDefault();
    const dataToSubmit = editingLitter || newLitter;
    let payload = {...dataToSubmit};
    if (typeof payload.expected_colors === 'string') {
        payload.expected_colors = payload.expected_colors.split(',').map(s => s.trim());
    }
    const { error } = await supabase.from('litters').upsert(payload);

    if (error) {
        toast({ variant: 'destructive', title: 'Error saving litter', description: error.message });
    } else {
        toast({ title: 'Success!', description: `Litter ${dataToSubmit.id ? 'updated' : 'added'}.`});
        setEditingLitter(null);
        setNewLitter({ sire: '', dam: '', due_date: '', status: 'Planned', expected_colors: [], notes: '' });
        fetchData('litters', setLitters, 'litters');
    }
  };

  const deleteItem = async (table, id, setter) => {
      const { error } = await supabase.from(table).delete().eq('id', id);
      if (error) {
          toast({ title: 'Error Deleting Item', description: error.message, variant: 'destructive' });
      } else {
          toast({ title: 'Success!', description: 'Item has been deleted.' });
          setter(prev => prev.filter(item => item.id !== id));
      }
  };

  const renderItemForList = (item, type) => {
    const actions = {
        puppy: {
            onEdit: () => setEditingPuppy(item),
            onDelete: () => deleteItem('puppies', item.id, setPuppies),
        },
        litter: {
            onEdit: () => setEditingLitter(item),
            onDelete: () => deleteItem('litters', item.id, setLitters),
        }
    };
    const title = type === 'litter' ? `${item.sire} & ${item.dam}` : item.name;
    const { onEdit, onDelete } = actions[type];
  };

  return (
    <>
      <Helmet>
        <title>Admin Dashboard | SWVA Chihuahua</title>
        <meta name="description" content="Manage your website content, puppies, and litters." />
      </Helmet>
      <div className="bg-secondary/10 min-h-screen">
      <div className="container mx-auto py-10">
        <h1 className="text-4xl font-serif font-bold mb-8 text-center text-primary">Admin Dashboard</h1>
        <Tabs defaultValue="puppies" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6 mb-8">
            <TabsTrigger value="puppies">Manage Puppies</TabsTrigger>
            <TabsTrigger value="dogs">Manage Our Dogs</TabsTrigger>
            <TabsTrigger value="litters">Manage Litters</TabsTrigger>
            <TabsTrigger value="content">Site Content</TabsTrigger>
            <TabsTrigger value="pages">Custom Pages</TabsTrigger>
            <TabsTrigger value="portal">Portal Sync</TabsTrigger>
          </TabsList>
          
          <TabsContent value="puppies">
            <PuppyManagementPanel
                puppies={puppies}
                litters={litters}
                editingPuppy={editingPuppy}
                setEditingPuppy={setEditingPuppy}
                newPuppy={newPuppy}
                onPuppyChange={(field, value) => setNewPuppy(p => ({...p, [field]: value}))}
                onPuppySubmit={handlePuppySubmit}
                loading={{ puppies: loading.puppies }}
                renderItem={renderItemForList}
            />
          </TabsContent>
          <TabsContent value="dogs">
            <DogManagementPanel
              breedingDogs={breedingDogs}
              handleDogSubmit={handleDogSubmit}
              handleDogUpdate={handleDogSubmit}
              deleteItem={deleteItem}
              setBreedingDogs={setBreedingDogs}
              loading={loading.dogs}
            />
          </TabsContent>
          <TabsContent value="litters">
            <LitterManagementPanel
              litters={litters}
              breedingDogs={breedingDogs}
              editingLitter={editingLitter}
              setEditingLitter={setEditingLitter}
              newLitter={newLitter}
              onLitterChange={(field, value) => {
                  const target = editingLitter ? setEditingLitter : setNewLitter;
                  target(p => ({...p, [field]: value}));
              }}
              onLitterSubmit={handleLitterSubmit}
              renderItem={renderItemForList}
            />
          </TabsContent>
          <TabsContent value="content">
            <SiteContentManager />
          </TabsContent>
          <TabsContent value="pages">
            <CustomPagesPanel />
          </TabsContent>
          <TabsContent value="portal">
            <PortalSyncPanel status={portalStatus} />
            <PortalSyncDebug data={debugData} />
          </TabsContent>
        </Tabs>
      </div>
      </div>
    </>
  );
};

export default AdminPage;
import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Save, FileText } from 'lucide-react';
import FaqManager from '@/components/admin/FaqManager';

const SiteContentManager = () => {
    const { toast } = useToast();
    const [selectedPage, setSelectedPage] = useState('home');
    const [pageData, setPageData] = useState({});
    const [loading, setLoading] = useState(false);

    const pagesToEdit = [
        { value: 'home', label: 'Home Page' },
        { value: 'about_us', label: 'About Us Page' },
        { value: 'faq', label: 'FAQ Page' }
    ];

    const fetchPageContent = useCallback(async (pageName) => {
        if (pageName === 'faq') {
            setPageData({});
            return;
        }
        setLoading(true);
        const { data, error } = await supabase
            .from('page_content')
            .select('content')
            .eq('page_name', pageName)
            .single();
        
        if (error && error.code !== 'PGRST116') { // PGRST116 = no rows found
             toast({ title: `Error fetching ${pageName} content`, description: error.message, variant: "destructive" });
        }
        
        setPageData(data?.content || {});
        setLoading(false);
    }, [toast]);

    useEffect(() => {
        fetchPageContent(selectedPage);
    }, [selectedPage, fetchPageContent]);

    const handleFieldChange = (field, value) => {
        setPageData(prev => ({...prev, [field]: value}));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const { error } = await supabase
            .from('page_content')
            .upsert({ page_name: selectedPage, content: pageData }, { onConflict: 'page_name' });

        if (error) {
            toast({ title: "Error saving content", description: error.message, variant: "destructive" });
        } else {
            toast({ title: "Success!", description: `${selectedPage} content has been updated.` });
        }
        setLoading(false);
    };

    const renderForm = () => {
        switch (selectedPage) {
            case 'home':
                return (
                    <div className="space-y-4">
                        <div>
                            <Label htmlFor="featuresTitle">"Why Choose Us" Section Title</Label>
                            <Input id="featuresTitle" value={pageData.features_title || ''} onChange={e => handleFieldChange('features_title', e.target.value)} />
                        </div>
                        <div>
                            <Label htmlFor="passionText">"Our Passion for Chihuahuas" Section Text</Label>
                            <Textarea id="passionText" rows={5} value={pageData.passion_text || ''} onChange={e => handleFieldChange('passion_text', e.target.value)} />
                        </div>
                    </div>
                );
            case 'about_us':
                return (
                    <div className="space-y-4">
                        <div>
                            <Label htmlFor="headerTitle">Header Title</Label>
                            <Input id="headerTitle" value={pageData.header_title || ''} onChange={e => handleFieldChange('header_title', e.target.value)} />
                        </div>
                         <div>
                            <Label htmlFor="headerSubtitle">Header Subtitle</Label>
                            <Textarea id="headerSubtitle" rows={2} value={pageData.header_subtitle || ''} onChange={e => handleFieldChange('header_subtitle', e.target.value)} />
                        </div>
                        <div>
                            <Label htmlFor="meetBreedersTitle">"Meet the Breeders" Title</Label>
                            <Input id="meetBreedersTitle" value={pageData.meet_the_breeders_title || ''} onChange={e => handleFieldChange('meet_the_breeders_title', e.target.value)} />
                        </div>
                        <div>
                            <Label htmlFor="meetBreedersContent">"Meet the Breeders" Content</Label>
                            <Textarea id="meetBreedersContent" rows={10} value={pageData.meet_the_breeders_content || ''} onChange={e => handleFieldChange('meet_the_breeders_content', e.target.value)} />
                        </div>
                    </div>
                );
            case 'faq':
                return <FaqManager />;
            default:
                return <p>Select a page to edit its content.</p>;
        }
    };

    return (
        <div className="card p-6">
            <h2 className="text-2xl font-serif text-primary mb-4 flex items-center"><FileText className="mr-3" /> Manage Site Content</h2>
            
            <div className="mb-6 max-w-sm">
                <Label>Select Page to Edit</Label>
                <Select value={selectedPage} onValueChange={setSelectedPage}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                        {pagesToEdit.map(page => (
                            <SelectItem key={page.value} value={page.value}>{page.label}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            
            {loading ? <Loader2 className="animate-spin" /> : (
                <form onSubmit={handleSubmit}>
                    {renderForm()}
                    {selectedPage !== 'faq' && (
                        <Button type="submit" className="btn-primary mt-6" disabled={loading}>
                            {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : <><Save className="mr-2 h-4 w-4" /> Save Content</>}
                        </Button>
                    )}
                </form>
            )}
        </div>
    );
};

export default SiteContentManager;
import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, PlusCircle, Edit, Trash2, Save, X } from 'lucide-react';

const FaqManager = () => {
    const { toast } = useToast();
    const [faqs, setFaqs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingFaq, setEditingFaq] = useState(null);
    const [newFaq, setNewFaq] = useState({ category: '', question: '', answer: '', display_order: 0 });

    const fetchFaqs = useCallback(async () => {
        setLoading(true);
        const { data, error } = await supabase.from('faqs').select('*').order('display_order');
        if (error) {
            toast({ title: "Error fetching FAQs", description: error.message, variant: "destructive" });
        } else {
            setFaqs(data);
        }
        setLoading(false);
    }, [toast]);

    useEffect(() => {
        fetchFaqs();
    }, [fetchFaqs]);
    
    const handleInputChange = (field, value, isNew) => {
        const setter = isNew ? setNewFaq : setEditingFaq;
        setter(prev => ({...prev, [field]: value}));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const faqData = editingFaq || newFaq;

        if (!faqData.question || !faqData.category) {
            toast({ title: "Error", description: "Category and Question are required.", variant: "destructive" });
            return;
        }

        let response;
        if(editingFaq) {
            response = await supabase.from('faqs').update(faqData).eq('id', editingFaq.id);
        } else {
            response = await supabase.from('faqs').insert(faqData);
        }
        
        if (response.error) {
            toast({ title: "Error saving FAQ", description: response.error.message, variant: "destructive" });
        } else {
            toast({ title: "Success!", description: `FAQ ${editingFaq ? 'updated' : 'added'}.` });
            setEditingFaq(null);
            setNewFaq({ category: '', question: '', answer: '', display_order: 0 });
            fetchFaqs();
        }
    };
    
    const handleDelete = async (id) => {
        const { error } = await supabase.from('faqs').delete().eq('id', id);
        if (error) {
            toast({ title: "Error deleting FAQ", description: error.message, variant: "destructive" });
        } else {
            toast({ title: "FAQ Deleted" });
            fetchFaqs();
        }
    };

    const FaqForm = ({ faq, handler, submitHandler, title, submitText, cancelHandler }) => (
        <form onSubmit={submitHandler} className="space-y-4 p-4 border rounded-lg bg-accent/10 mb-6">
            <h3 className="text-lg font-serif text-primary flex items-center">{title}</h3>
            <div><Label>Category</Label><Input value={faq.category} onChange={e => handler('category', e.target.value)} /></div>
            <div><Label>Question</Label><Input value={faq.question} onChange={e => handler('question', e.target.value)} /></div>
            <div><Label>Answer</Label><Textarea value={faq.answer} onChange={e => handler('answer', e.target.value)} rows={5} /></div>
            <div><Label>Display Order</Label><Input type="number" value={faq.display_order} onChange={e => handler('display_order', parseInt(e.target.value, 10) || 0)} /></div>
            <div className="flex gap-2 pt-2">
                <Button type="submit" className="w-full btn-primary"><Save className="mr-2 h-4 w-4" />{submitText}</Button>
                {cancelHandler && <Button type="button" variant="outline" className="w-full" onClick={cancelHandler}><X className="mr-2 h-4 w-4" />Cancel</Button>}
            </div>
        </form>
    );

    return (
        <div className="grid lg:grid-cols-2 gap-8 items-start mt-4">
            <div>
            {editingFaq 
                ? <FaqForm faq={editingFaq} handler={(f,v) => handleInputChange(f,v,false)} submitHandler={handleSubmit} title={<><Edit className="mr-2"/>Edit FAQ</>} submitText="Save Changes" cancelHandler={() => setEditingFaq(null)} />
                : <FaqForm faq={newFaq} handler={(f,v) => handleInputChange(f,v,true)} submitHandler={handleSubmit} title={<><PlusCircle className="mr-2"/>Add New FAQ</>} submitText="Add FAQ" />
            }
            </div>
            <div>
                 <h3 className="text-lg font-serif text-primary mb-2">Existing FAQs ({faqs.length})</h3>
                {loading ? <Loader2 className="animate-spin" /> : (
                    <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                        {faqs.map(faq => (
                            <div key={faq.id} className="flex items-start justify-between p-3 bg-white rounded-md shadow-sm">
                                <div className="flex-1">
                                    <p className="font-semibold text-text-primary text-sm">{faq.question}</p>
                                    <p className="text-xs text-accent font-medium">{faq.category}</p>
                                </div>
                                <div className="flex items-center gap-1 ml-4">
                                    <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => setEditingFaq(faq)}><Edit className="h-4 w-4" /></Button>
                                    <Button size="icon" variant="destructive" className="h-8 w-8" onClick={() => handleDelete(faq.id)}><Trash2 className="h-4 w-4" /></Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FaqManager;
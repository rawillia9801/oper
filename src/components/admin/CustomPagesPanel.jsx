import React, { useState, useEffect, useCallback } from 'react';
import { FilePlus, Edit, Trash2, Loader2, Save, X } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const CustomPagesPanel = () => {
    const { toast } = useToast();
    const [pages, setPages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingPage, setEditingPage] = useState(null);
    const [newPage, setNewPage] = useState({ title: '', path: '', content: '' });

    const fetchPages = useCallback(async () => {
        setLoading(true);
        const { data, error } = await supabase.from('pages').select('*').order('created_at');
        if (error) {
            toast({ title: "Error fetching pages", description: error.message, variant: "destructive" });
        } else {
            setPages(data);
        }
        setLoading(false);
    }, [toast]);

    useEffect(() => {
        fetchPages();
    }, [fetchPages]);

    const handlePageChange = (field, value) => {
        const target = editingPage ? setEditingPage : setNewPage;
        target(prev => ({ ...prev, [field]: value }));
    };

    const handlePageSubmit = async (e) => {
        e.preventDefault();
        const pageData = editingPage || newPage;
        if (!pageData.title || !pageData.path) {
            toast({ title: "Error", description: "Title and Path are required.", variant: "destructive" });
            return;
        }

        const pageToUpsert = { ...pageData, path: pageData.path.toLowerCase().replace(/\s+/g, '-') };

        if (editingPage) {
            const { data, error } = await supabase.from('pages').update({ title: pageToUpsert.title, path: pageToUpsert.path, content: pageToUpsert.content }).eq('id', editingPage.id).select().single();
            if (error) { toast({ title: "Error updating page", description: error.message, variant: "destructive" }); }
            else {
                setPages(pages.map(p => p.id === editingPage.id ? data : p));
                setEditingPage(null);
                toast({ title: "Success!", description: "Page has been updated." });
            }
        } else {
            const { data, error } = await supabase.from('pages').insert([pageToUpsert]).select();
            if (error) { toast({ title: "Error adding page", description: error.message, variant: "destructive" }); }
            else {
                setPages(prev => [...prev, data[0]]);
                setNewPage({ title: '', path: '', content: '' });
                toast({ title: "Success!", description: "New page has been created." });
            }
        }
    };

    const deletePage = async (id) => {
        const { error } = await supabase.from('pages').delete().eq('id', id);
        if (error) {
            toast({ title: "Error deleting page", description: error.message, variant: "destructive" });
        } else {
            setPages(pages.filter(p => p.id !== id));
            toast({ title: "Page Deleted", description: "The page has been removed." });
        }
    };
    
    const modules = {
      toolbar: [
        [{ 'header': [1, 2, 3, false] }],
        ['bold', 'italic', 'underline', 'strike', 'blockquote'],
        [{'list': 'ordered'}, {'list': 'bullet'}, {'indent': '-1'}, {'indent': '+1'}],
        ['link'],
        ['clean']
      ],
    };

    const pageForm = (page, handler, submitHandler, title, submitText, cancelHandler) => (
        <form onSubmit={submitHandler} className="space-y-4 p-4 border rounded-lg bg-accent/10 mb-6">
            <h3 className="text-lg font-serif text-primary flex items-center"><FilePlus className="mr-2" /> {title}</h3>
            <div><Label htmlFor="pageTitle">Page Title</Label><Input id="pageTitle" value={page.title} onChange={e => handler('title', e.target.value)} /></div>
            <div><Label htmlFor="pagePath">Page Path (e.g., 'about-our-process')</Label><Input id="pagePath" value={page.path} onChange={e => handler('path', e.target.value)} /></div>
            <div>
                <Label htmlFor="pageContent">Content</Label>
                <ReactQuill 
                    id="pageContent"
                    theme="snow" 
                    value={page.content || ''} 
                    onChange={(content) => handler('content', content)}
                    modules={modules}
                />
            </div>
            <div className="flex gap-2 pt-2">
                <Button type="submit" className="w-full btn-primary"><Save className="mr-2 h-4 w-4" />{submitText}</Button>
                {cancelHandler && <Button type="button" variant="outline" className="w-full" onClick={cancelHandler}><X className="mr-2 h-4 w-4" />Cancel</Button>}
            </div>
        </form>
    );

    return (
        <div className="grid lg:grid-cols-2 gap-8 items-start">
            <div className="card p-6">
                {editingPage 
                    ? pageForm(editingPage, handlePageChange, handlePageSubmit, `Editing: ${editingPage.title}`, 'Save Changes', () => setEditingPage(null))
                    : pageForm(newPage, handlePageChange, handlePageSubmit, 'Create New Page', 'Create Page')
                }
            </div>
            <div className="card p-6">
                <h3 className="text-lg font-serif text-primary mb-2">Existing Pages ({pages.length})</h3>
                {loading ? <Loader2 className="animate-spin" /> : (
                    <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                        {pages.map(page => (
                            <div key={page.id} className="flex items-center justify-between p-3 bg-white rounded-md shadow-sm">
                                <div>
                                    <p className="font-semibold text-text-primary">{page.title}</p>
                                    <a href={`/p/${page.path}`} target="_blank" rel="noopener noreferrer" className="text-xs text-accent hover:underline">/p/{page.path}</a>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => setEditingPage(page)}><Edit className="h-4 w-4" /></Button>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild><Button size="icon" variant="destructive" className="h-8 w-8"><Trash2 className="h-4 w-4" /></Button></AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader><AlertDialogTitle>Are you sure?</AlertDialogTitle><AlertDialogDescription>This will permanently delete the page '{page.title}'.</AlertDialogDescription></AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => deletePage(page.id)}>Delete</AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CustomPagesPanel;
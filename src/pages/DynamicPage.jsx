import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabaseClient';
import { Loader2, FileWarning, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import 'react-quill/dist/quill.snow.css';

const DynamicPage = () => {
    const { pagePath } = useParams();
    const [page, setPage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchPage = async () => {
            setLoading(true);
            setError(false);
            const { data, error } = await supabase
                .from('pages')
                .select('title, content')
                .eq('path', pagePath)
                .single();

            if (error || !data) {
                console.error("Error fetching dynamic page:", error);
                setError(true);
            } else {
                setPage(data);
            }
            setLoading(false);
        };

        fetchPage();
    }, [pagePath]);

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 text-center py-20">
                <FileWarning size={64} className="mx-auto mb-4 text-destructive" />
                <h1 className="text-4xl font-serif text-primary mb-4">Page Not Found</h1>
                <p className="text-text-secondary mb-8">The page you're looking for doesn't exist or has been moved.</p>
                <Button asChild>
                    <Link to="/">
                        <Home className="mr-2 h-4 w-4" /> Go to Homepage
                    </Link>
                </Button>
            </div>
        );
    }

    return (
        <>
            <Helmet>
                <title>{page.title} - Southwest Virginia Chihuahua</title>
                <meta name="description" content={`Learn more about ${page.title} at Southwest Virginia Chihuahua.`} />
            </Helmet>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
            >
                <section className="py-16 md:py-24 bg-gradient-to-b from-secondary/20 to-background">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-4xl md:text-5xl font-serif text-primary">{page.title}</h1>
                    </div>
                </section>
                <section className="content-section">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <div 
                            className="prose lg:prose-xl max-w-none text-text-secondary" 
                            dangerouslySetInnerHTML={{ __html: page.content }}
                        />
                    </div>
                </section>
            </motion.div>
        </>
    );
};

export default DynamicPage;
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertTriangle, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

const NotFoundPage = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found (404) - SWVA Chihuahua</title>
        <meta name="description" content="Oops! The page you're looking for at SWVA Chihuahua couldn't be found. Let's get you back on track." />
      </Helmet>
      <div className="min-h-[calc(100vh-160px)] flex items-center justify-center text-center py-12 bg-gradient-to-br from-secondary/10 via-background to-accent/10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4"
        >
          <AlertTriangle size={80} className="mx-auto mb-8 text-destructive" />
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary mb-4">404</h1>
          <h2 className="text-2xl md:text-3xl font-serif text-primary mb-6">Oops! Page Not Found.</h2>
          <p className="text-lg text-text-secondary max-w-md mx-auto mb-10">
            It seems the page you were looking for doesn't exist or has been moved. Don't worry, let's get you back to sniffing out some cute puppies!
          </p>
          <Button asChild size="lg" className="btn-primary group">
            <Link to="/">
              <Home size={20} className="mr-2" />
              Go to Homepage
            </Link>
          </Button>
           <img  
            alt="A confused looking Chihuahua puppy tilting its head" 
            className="w-48 h-auto mx-auto mt-12 rounded-lg shadow-md opacity-80"
             src="https://images.unsplash.com/photo-1538666900070-f872f692177d" />
        </motion.div>
      </div>
    </>
  );
};

export default NotFoundPage;
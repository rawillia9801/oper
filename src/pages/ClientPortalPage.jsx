import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { LogIn, UserCircle, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useNavigate } from 'react-router-dom';
import { useToast } from "@/components/ui/use-toast";

const ClientPortalPage = () => {
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    toast({
      title: "Welcome, Admin!",
      description: "Redirecting you to the admin panel...",
    });
    navigate('/admin');
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <>
      <Helmet>
        <title>Admin Login - Southwest Virginia Chihuahua</title>
        <meta name="description" content="Log in to the Southwest Virginia Chihuahua admin portal to manage website content." />
      </Helmet>

      <motion.div variants={pageVariants} initial="initial" animate="animate">
        <section className="py-16 md:py-24 bg-gradient-to-b from-accent/20 to-background">
          <div className="container mx-auto px-4 text-center">
            <Shield size={64} className="mx-auto mb-4 text-primary" />
            <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Admin Portal</h1>
            <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
              Please log in to manage site content.
            </p>
          </div>
        </section>

        <section className="content-section">
          <div className="container mx-auto px-4 max-w-md">
            <motion.div 
              className="card p-8 md:p-10"
              initial={{ opacity: 0, y:30 }}
              animate={{ opacity: 1, y:0 }}
              transition={{ duration:0.6, delay:0.2 }}
            >
              <form onSubmit={handleLogin} className="space-y-6">
                <div className="text-center mb-6">
                  <LogIn size={36} className="mx-auto text-primary mb-2" />
                  <h2 className="text-2xl font-serif text-primary">Secure Login</h2>
                </div>
                <div>
                  <Label htmlFor="email" className="text-sm font-medium text-text-primary">Email Address</Label>
                  <Input type="email" name="email" id="email" placeholder="admin@example.com" required className="mt-1 input-field" />
                </div>
                <div>
                  <Label htmlFor="password" className="text-sm font-medium text-text-primary">Password</Label>
                  <Input type="password" name="password" id="password" placeholder="••••••••" required className="mt-1 input-field" />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-primary focus:ring-accent border-gray-300 rounded" />
                    <Label htmlFor="remember-me" className="ml-2 text-text-secondary">Remember me</Label>
                  </div>
                </div>
                <Button type="submit" className="w-full btn-primary group">
                  Sign In <LogIn size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </motion.div>
          </div>
        </section>
      </motion.div>
    </>
  );
};

export default ClientPortalPage;
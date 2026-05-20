import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Lock, LogIn, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/supabaseClient';

const LOCAL_ADMIN_PASSWORD = 'Today2020';

const AdminLoginPage = () => {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      if (password === LOCAL_ADMIN_PASSWORD) {
        sessionStorage.setItem('swva-admin-auth', 'true');
        toast({ title: 'Login Successful!', description: 'Redirecting to admin panel...' });
        navigate('/adoptions/ADP-2025-0042');
        return;
      }

      const { data, error } = await supabase.functions.invoke('check-admin-password', {
        body: { password },
      });

      if (error) throw error;
      
      if (data.success) {
        sessionStorage.setItem('swva-admin-auth', 'true');
        toast({ title: 'Login Successful!', description: 'Redirecting to admin panel...' });
        navigate('/adoptions/ADP-2025-0042');
      } else {
        toast({ title: 'Login Failed', description: 'Incorrect password. Please try again.', variant: 'destructive' });
        setPassword('');
      }
    } catch (err) {
      toast({ title: 'Error', description: 'An error occurred during login. Please try again later.', variant: 'destructive' });
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Admin Login - SWVA Chihuahua</title>
      </Helmet>
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-background to-accent/20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md p-8 space-y-8 bg-card rounded-2xl shadow-2xl"
        >
          <div className="text-center">
            <Lock className="mx-auto h-12 w-12 text-primary" />
            <h1 className="mt-6 text-3xl font-serif text-primary">Admin Access</h1>
            <p className="mt-2 text-sm text-text-secondary">Please enter the password to continue.</p>
          </div>
          <form className="space-y-6" onSubmit={handleLogin}>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <Button type="submit" className="w-full btn-primary" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    <LogIn className="mr-2 h-4 w-4" />
                    Sign In
                  </>
                )}
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </>
  );
};

export default AdminLoginPage;

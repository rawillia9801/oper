import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { PawPrint, CalendarDays, Mail, Users, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useToast } from "@/components/ui/use-toast";
import { supabase } from '@/lib/supabaseClient';

const LitterCard = ({ litter, index }) => {
  const { toast } = useToast();
  const handleJoinWaitlist = () => {
     toast({
        title: `🚧 Join Waitlist for ${litter.sire} & ${litter.dam}'s Litter`,
        description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
      });
  };

  return (
    <motion.div
      className="card p-6 flex flex-col"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
    >
      <div className="flex flex-col sm:flex-row justify-between items-start mb-4">
        <div>
          <h3 className="text-2xl font-serif text-primary">
            {litter.sire} <span className="text-accent">&</span> {litter.dam}
          </h3>
          <p className="text-accent font-semibold text-sm flex items-center mt-1">
            <CalendarDays size={16} className="mr-2" /> Expected: {litter.due_date}
          </p>
        </div>
        <div className="flex mt-3 sm:mt-0 gap-2">
            <img  alt={`${litter.sire} Chihuahua`} className="w-16 h-16 rounded-full object-cover border-2 border-accent" src="https://images.unsplash.com/photo-1607386176712-d8baeb6178a7" />
            <img  alt={`${litter.dam} Chihuahua`} className="w-16 h-16 rounded-full object-cover border-2 border-primary" src="https://images.unsplash.com/photo-1703533195571-bea04ad766ec" />
        </div>
      </div>
      
      <div className="mb-4">
        <h4 className="font-semibold text-text-primary text-sm mb-1">Expected Colors/Coats:</h4>
        <p className="text-text-secondary text-sm">{(litter.expected_colors || []).join(', ')}</p>
      </div>
      <p className="text-text-secondary text-sm mb-6 flex-grow">{litter.notes}</p>
      <Button onClick={handleJoinWaitlist} className="btn-primary group mt-auto w-full sm:w-auto self-start">
        Join Waiting List <Users size={18} className="ml-2 group-hover:scale-110 transition-transform" />
      </Button>
    </motion.div>
  );
};

const UpcomingLittersPage = () => {
  const [upcomingLittersData, setUpcomingLittersData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLitters = async () => {
      setLoading(true);
      const { data, error } = await supabase.from('litters').select('*').order('created_at', { ascending: false });
      if (error) {
        console.error('Error fetching litters:', error);
      } else {
        setUpcomingLittersData(data);
      }
      setLoading(false);
    };
    fetchLitters();
  }, []);

  return (
    <>
      <Helmet>
        <title>Upcoming Chihuahua Litters - Southwest Virginia Chihuahua</title>
        <meta name="description" content="Discover upcoming Chihuahua litters at Southwest Virginia Chihuahua. Learn about expected arrival dates, parent pairings, and how to join our waiting list." />
      </Helmet>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <section className="py-16 md:py-24 bg-gradient-to-b from-accent/10 to-background">
          <div className="container mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6, delay: 0.1}}>
              <CalendarDays size={64} className="mx-auto mb-4 text-primary" />
              <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Upcoming Litters</h1>
              <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
                Exciting news! Get a sneak peek at our planned Chihuahua litters and learn how to reserve your spot.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="content-section">
          <div className="container mx-auto px-4">
             {loading ? (
                <div className="flex justify-center items-center py-12"><Loader2 className="w-12 h-12 animate-spin text-primary" /></div>
            ) : upcomingLittersData.length > 0 ? (
              <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
                {upcomingLittersData.map((litter, index) => (
                  <LitterCard key={litter.id} litter={litter} index={index} />
                ))}
              </div>
            ) : (
              <motion.div 
                className="text-center py-10 card"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
              >
                <PawPrint size={48} className="mx-auto mb-4 text-secondary" />
                <h3 className="text-xl font-serif text-primary mb-2">No Upcoming Litters Announced</h3>
                <p className="text-text-secondary">
                  We are currently planning our next pairings. Please check back soon or use the admin panel to add a new litter.
                </p>
              </motion.div>
            )}
          </div>
        </section>
        
        <section className="content-section content-section-alt">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <motion.div 
              initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{once:true}} transition={{duration:0.6, delay:0.2}}
            >
              <Mail size={48} className="mx-auto mb-4 text-primary" />
              <h2 className="text-2xl md:text-3xl font-serif text-primary mb-4">Joining Our Waiting List</h2>
              <p className="text-text-secondary mb-6">
                Our waiting list gives approved families priority selection of puppies from upcoming litters. To join, please fill out our adoption application and specify your interest in being on the waiting list. A small, non-refundable deposit may be required to secure your spot.
              </p>
              <Button asChild size="lg" className="btn-accent">
                <a href="https://portal.swvachihuahua.com/" target="_blank" rel="noopener noreferrer">Adoption Application</a>
              </Button>
               <p className="text-xs text-text-secondary mt-4">
                Please note: Joining the waiting list does not guarantee a puppy, but it significantly increases your chances.
              </p>
            </motion.div>
          </div>
        </section>
      </motion.div>
    </>
  );
};

export default UpcomingLittersPage;
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Dog, PawPrint, FileText, Search, CheckCircle, Package, BarChart, CreditCard, Truck, Heart, XSquare, Loader2, Award, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/supabaseClient';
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

const PuppyCard = ({ puppy, index, litterName }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.1 } }
  };

  const isAvailable = puppy.status === 'Available';

  return (
    <motion.div variants={cardVariants} className="card card-interactive overflow-hidden flex flex-col bg-white/80">
      <div className="relative aspect-square bg-secondary/20">
        <img alt={puppy.name || 'A cute Chihuahua puppy'} className="w-full h-full object-cover" src={puppy.image_url || "https://images.unsplash.com/photo-1589041528284-9cd3e6a193f5"} />
        <div className={`absolute top-2 right-2 px-3 py-1 text-xs font-bold text-white rounded-full ${isAvailable ? 'bg-green-500' : 'bg-primary'}`}>
          {puppy.status}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-serif text-primary mb-2">{puppy.name}</h3>
        {litterName && <p className="text-xs text-accent font-semibold mb-2 flex items-center"><Users size={12} className="mr-1.5" /> From {litterName}'s Litter</p>}
        <p className="text-sm text-text-secondary mb-1"><strong>Gender:</strong> {puppy.gender}</p>
        <p className="text-sm text-text-secondary mb-1"><strong>DOB:</strong> {puppy.dob}</p>
        <p className="text-sm text-text-secondary mb-1"><strong>Color:</strong> {puppy.color}</p>
        {puppy.coat_type && <p className="text-sm text-text-secondary mb-1"><strong>Coat:</strong> {puppy.coat_type}</p>}
        {puppy.registry && <p className="text-sm text-text-secondary mb-3 flex items-center"><Award size={14} className="mr-1.5" /> <strong>Registry:</strong> {puppy.registry}</p>}
        <p className="text-text-primary text-lg font-semibold mb-3">
          ${puppy.price}
        </p>
        <div className="flex-grow" />
        
        <div className="mt-auto space-y-2 pt-4">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" className="w-full btn-outline-primary group">
                Description
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="max-w-2xl">
              <AlertDialogHeader>
                <AlertDialogTitle className="font-serif text-2xl text-primary">About {puppy.name}</AlertDialogTitle>
                <AlertDialogDescription asChild>
                  <div className="my-4 text-text-secondary leading-relaxed space-y-4">
                     <p>{puppy.description || "No description provided."}</p>
                     {puppy.notes && (
                       <div>
                         <h4 className="font-semibold text-primary">Personality Notes:</h4>
                         <p>{puppy.notes}</p>
                       </div>
                     )}
                     <div className="mt-4 pt-4 border-t">
                      <p className="text-xs">All our puppies come with first vaccinations, deworming, a vet health check, and a puppy starter pack.</p>
                     </div>
                  </div>
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Close</AlertDialogCancel>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          
          <Button asChild disabled={!isAvailable} className={`w-full group ${isAvailable ? 'btn-primary' : 'btn-secondary opacity-70'}`}>
            <a href={isAvailable ? "https://portal.swvachihuahua.com/" : undefined} target="_blank" rel="noopener noreferrer">
              {isAvailable ? 'Apply Now' : 'Adopted'}
              {isAvailable ? <Heart size={18} className="ml-2" /> : <XSquare size={18} className="ml-2" />}
            </a>
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

const adoptionSteps = [
    { icon: <FileText size={32} className="text-primary flex-shrink-0" />, title: "1️⃣ Submit an Application", description: "Start by completing our Puppy Application Form. This helps us learn more about you, your household, and what kind of puppy would be the best match." },
    { icon: <Search size={32} className="text-primary flex-shrink-0" />, title: "2️⃣ Application Review", description: "We carefully review each application to ensure our puppies are placed in loving, responsible homes. You’ll receive a confirmation email shortly after submission, and we typically reach out within 1–2 business days." },
    { icon: <CheckCircle size={32} className="text-primary flex-shrink-0" />, title: "3️⃣ Application Approval & Deposit", description: "Once approved, we’ll notify you via email or phone. A non-refundable deposit of $250 is required to reserve your chosen puppy. You’ll also receive a deposit agreement outlining the terms. You can pay securely via PayPal, credit/debit card, Cash App, or e-check." },
    { icon: <Package size={32} className="text-primary flex-shrink-0" />, title: "4️⃣ Receive Your Reservation Packet", description: "After your deposit is received, we’ll send you a Reservation Packet including: A customized Bill of Sale, Care and feeding instructions, Puppy progress updates, and a Preparation checklist for your puppy’s arrival." },
    { icon: <BarChart size={32} className="text-primary flex-shrink-0" />, title: "5️⃣ Puppy Updates & Milestones", description: "Throughout your puppy’s growth, we’ll provide regular updates including: Weight tracking, Milestone achievements (like first deworming, socialization, and vet visits), and Photos and videos as available." },
    { icon: <CreditCard size={32} className="text-primary flex-shrink-0" />, title: "6️⃣ Final Payment & Contract", description: "The remaining balance is due before pickup, no later than your scheduled appointment. Once paid in full, you’ll receive: The official Sales Contract, Health Guarantee, Vaccination Records, Pedigree (if applicable), and Registration paperwork." },
    { icon: <Truck size={32} className="text-primary flex-shrink-0" />, title: "7️⃣ Pickup Day!", description: "We do not allow home pickups. Instead, we will arrange a mutually convenient safe public meeting location, or you may opt for delivery (available for an additional mileage fee). You’ll also receive a New Puppy Binder full of helpful resources." },
    { icon: <Heart size={32} className="text-primary flex-shrink-0" />, title: "8️⃣ Lifelong Support", description: "We’re here for the life of your Chihuahua. Whether you need training tips, health advice, or just want to share photos—we love updates and are happy to help." },
];

const AvailablePuppiesPage = () => {
  const [puppies, setPuppies] = useState([]);
  const [litters, setLitters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [puppyRes, litterRes] = await Promise.all([
        supabase.from('puppies').select('*').order('created_at', { ascending: false }),
        supabase.from('litters').select('id, sire, dam')
      ]);

      if (puppyRes.error) console.error("Error fetching puppies:", puppyRes.error);
      else setPuppies(puppyRes.data);
      
      if (litterRes.error) console.error("Error fetching litters:", litterRes.error);
      else setLitters(litterRes.data);

      setLoading(false);
    };
    fetchData();
  }, []);

  const getLitterName = (litterId) => {
    if (!litterId) return null;
    const litter = litters.find(l => l.id === litterId);
    return litter ? `${litter.sire} & ${litter.dam}` : null;
  };

  const availablePuppies = puppies.filter(p => p.status === 'Available');
  const adoptedPuppies = puppies.filter(p => p.status === 'Adopted');

  return (
    <>
      <Helmet>
        <title>Available Chihuahua Puppies - Southwest Virginia Chihuahua | Find Your New Puppy</title>
        <meta name="description" content="Browse our currently available Chihuahua puppies for sale in Southwest Virginia. View photos, details, and apply to adopt your perfect furry companion from Southwest Virginia Chihuahua." />
      </Helmet>

      <motion.div
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.1 }}
      >
        <section className="py-16 md:py-24 bg-gradient-to-b from-accent/20 to-background">
          <div className="container mx-auto px-4 text-center">
            <motion.div variants={{hidden: {opacity:0, y:20}, visible: {opacity:1, y:0, transition:{duration:0.6}}}}>
              <Dog size={64} className="mx-auto mb-4 text-primary" />
              <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Our Available Puppies</h1>
              <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
                Meet the newest members of our family, ready to find their forever homes.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="content-section">
          <div className="container mx-auto px-4">
            {loading ? (
              <div className="flex justify-center items-center py-12"><Loader2 className="w-12 h-12 animate-spin text-primary" /></div>
            ) : availablePuppies.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {availablePuppies.map((puppy, index) => (
                  <PuppyCard key={puppy.id} puppy={puppy} index={index} litterName={getLitterName(puppy.litter_id)} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 card">
                <h3 className="text-2xl font-serif text-primary">No Puppies Available Right Now</h3>
                <p className="text-text-secondary mt-2">Please check back soon or contact us about upcoming litters!</p>
              </div>
            )}
          </div>
        </section>
        
        <section className="content-section content-section-alt">
            <div className="container mx-auto px-4">
                <div className="section-title">
                    <h2 className="text-3xl md:text-4xl font-serif">Our Adoption Process</h2>
                    <p className="mt-4 text-lg text-text-secondary">Your journey to welcoming a new family member.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-x-8 gap-y-10">
                    {adoptionSteps.map((step, index) => (
                        <motion.div 
                            key={index} 
                            className="flex items-start gap-6"
                            initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            {step.icon}
                            <div>
                                <h3 className="text-xl font-serif text-primary mb-2">{step.title}</h3>
                                <p className="text-text-secondary leading-relaxed">{step.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
                <div className="text-center mt-12">
                    <Button asChild size="lg" className="btn-accent">
                        <a href="https://portal.swvachihuahua.com/" target="_blank" rel="noopener noreferrer">Start Your Application</a>
                    </Button>
                </div>
            </div>
        </section>

        <section className="content-section">
          <div className="container mx-auto px-4">
            <div className="section-title">
              <h2 className="text-2xl md:text-3xl font-serif">Recently Adopted</h2>
              <p className="mt-2 text-text-secondary">These little ones have found their forever homes!</p>
            </div>
             {loading ? (
               <div className="flex justify-center items-center py-12"><Loader2 className="w-12 h-12 animate-spin text-primary" /></div>
            ) : adoptedPuppies.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 opacity-80">
                {adoptedPuppies.map((puppy, index) => (
                  <PuppyCard key={puppy.id} puppy={puppy} index={index} litterName={getLitterName(puppy.litter_id)} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 card">
                 <h3 className="text-2xl font-serif text-primary">No recent adoptions to show.</h3>
                 <p className="text-text-secondary mt-2">Check out our available puppies above!</p>
              </div>
            )}
          </div>
        </section>
      </motion.div>
    </>
  );
};

export default AvailablePuppiesPage;
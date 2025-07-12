import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Heart, Dna, Loader2, Shirt, BadgeCheck } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';

const DogCard = ({ dog, index }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: index * 0.1 } }
  };

  return (
    <motion.div variants={cardVariants} className="card overflow-hidden flex flex-col md:flex-row gap-6 p-6">
      <div className="md:w-1/3 flex-shrink-0">
        <div className="aspect-square rounded-lg overflow-hidden border-4 border-accent shadow-lg">
          <img  
            alt={`${dog.name}, a ${dog.color} Chihuahua`} 
            className="w-full h-full object-cover" 
            src={dog.image_url || "https://images.unsplash.com/photo-1607386176712-d8baeb6178a7"} 
          />
        </div>
      </div>
      <div className="md:w-2/3">
        <h3 className="text-3xl font-serif text-primary mb-2">{dog.name}</h3>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-text-secondary mb-4">
          <span className="flex items-center"><Heart size={14} className="mr-1.5 text-accent" /> {dog.gender}</span>
          <span className="flex items-center"><Dna size={14} className="mr-1.5 text-accent" /> {dog.color}</span>
          {dog.coat_type && <span className="flex items-center"><Shirt size={14} className="mr-1.5 text-accent" /> {dog.coat_type}</span>}
        </div>
        <p className="text-text-secondary leading-relaxed mb-4">{dog.description}</p>
        
        {dog.registrations && dog.registrations.length > 0 && (
          <div>
            <h4 className="font-semibold text-text-primary mb-2">Registrations</h4>
            <div className="flex flex-wrap gap-2">
              {dog.registrations.map((reg, i) => (
                <div key={i} className="flex items-center gap-2 text-xs bg-secondary/20 text-secondary-foreground py-1 px-3 rounded-full">
                  <BadgeCheck size={14} />
                  <strong>{reg.name}:</strong>
                  <span>{reg.number}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const OurDogs = () => {
  const [breedingDogs, setBreedingDogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDogs = async () => {
      setLoading(true);
      const { data, error } = await supabase.from('breeding_dogs').select('*').order('created_at');
      if (error) {
        console.error('Error fetching breeding dogs:', error);
      } else {
        setBreedingDogs(data);
      }
      setLoading(false);
    };
    fetchDogs();
  }, []);

  return (
    <>
      <Helmet>
        <title>Our Dogs - Southwest Virginia Chihuahua</title>
        <meta name="description" content="Meet our beloved breeding dogs at Southwest Virginia Chihuahua. Learn about the sires and dams that are the foundation of our program." />
      </Helmet>
      
      <motion.div initial="hidden" animate="visible" transition={{ staggerChildren: 0.1 }}>
        <section className="py-16 md:py-24 bg-gradient-to-b from-primary/10 to-background">
          <div className="container mx-auto px-4 text-center">
            <motion.div variants={{hidden: {opacity:0, y:20}, visible: {opacity:1, y:0, transition:{duration:0.6}}}}>
              <Heart size={64} className="mx-auto mb-4 text-primary" />
              <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Meet Our Family</h1>
              <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
                The heart and soul of our breeding program. These are our beloved family members who produce our exceptional puppies.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="content-section">
          <div className="container mx-auto px-4">
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
              </div>
            ) : breedingDogs.length > 0 ? (
              <div className="space-y-10">
                {breedingDogs.map((dog, index) => (
                  <DogCard key={dog.id} dog={dog} index={index} />
                ))}
              </div>
            ) : (
              <motion.div 
                className="text-center py-10 card"
                variants={{hidden: {opacity:0}, visible: {opacity:1, transition:{delay:0.2}}}}
              >
                <Heart size={48} className="mx-auto mb-4 text-secondary" />
                <h3 className="text-xl font-serif text-primary mb-2">Our Dogs Information Coming Soon</h3>
                <p className="text-text-secondary">
                  We are currently updating this page with details about our amazing dogs. Please check back soon!
                </p>
              </motion.div>
            )}
          </div>
        </section>
      </motion.div>
    </>
  );
};

export default OurDogs;

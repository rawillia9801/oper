import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { PawPrint, Dna, ShieldCheck, Mail, FileText, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import DeliveryCalculator from '@/components/DeliveryCalculator';
import { supabase } from '@/lib/supabaseClient';

const StudCard = ({ stud, index }) => (
  <motion.div
    className="card card-interactive p-6 text-center"
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
  >
    <img alt={stud.name} className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-accent" src={stud.image_url || "https://images.unsplash.com/photo-1607386176712-d8baeb6178a7"} />
    <h3 className="text-xl font-serif font-semibold text-primary mb-2">{stud.name.replace('SWVA Chihuahua', 'Southwest Virginia Chihuahua')}</h3>
    <p className="text-text-secondary text-sm">{stud.description}</p>
  </motion.div>
);

const StudServicesPage = () => {
  const [studDogs, setStudDogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStuds = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('breeding_dogs')
        .select('*')
        .eq('is_stud', true)
        .order('created_at', { ascending: true });
      
      if(error) {
        console.error("Error fetching stud dogs:", error);
      } else {
        setStudDogs(data);
      }
      setLoading(false);
    };

    fetchStuds();
  }, []);

  return (
    <>
      <Helmet>
        <title>Chihuahua Stud Services - Southwest Virginia Chihuahua</title>
        <meta name="description" content="Explore Southwest Virginia Chihuahua's exceptional Chihuahua stud dogs available for stud services. Our studs have excellent health, and proven temperaments." />
      </Helmet>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        
        <section className="py-16 md:py-24 bg-gradient-to-b from-secondary/20 to-background">
          <div className="container mx-auto px-4 text-center">
            <motion.div initial={{ opacity: 0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}>
              <Dna size={64} className="mx-auto mb-4 text-primary" />
              <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Stud Services</h1>
              <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
                Offering stud services from our quality, health-tested Chihuahuas to approved females.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="content-section">
          <div className="container mx-auto px-4">
            <div className="section-title">
              <h2 className="text-3xl md:text-4xl font-serif">🐶 Available Studs</h2>
            </div>
             {loading ? (
                <div className="flex justify-center items-center py-12"><Loader2 className="w-12 h-12 animate-spin text-primary" /></div>
            ) : studDogs.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {studDogs.map((stud, index) => (
                  <StudCard key={stud.id} stud={stud} index={index} />
                ))}
              </div>
            ) : (
                 <div className="text-center py-12 card">
                    <h3 className="text-2xl font-serif text-primary">No Studs Available Currently</h3>
                    <p className="text-text-secondary mt-2">Please check back soon or use the admin panel to update a dog's stud status!</p>
                </div>
            )}
          </div>
        </section>
        
        <section className="content-section content-section-alt">
          <div className="container mx-auto px-4 max-w-4xl">
             <Accordion type="single" collapsible defaultValue="item-1" className="w-full space-y-4">
                <AccordionItem value="item-1" className="bg-white shadow-lg rounded-lg border border-transparent">
                  <AccordionTrigger className="px-6 py-4 text-left text-lg font-serif text-primary hover:no-underline">💲 Stud Fee Structure</AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-2 text-text-secondary text-base leading-relaxed">
                    <p><strong>Standard Stud Fee: $600</strong></p>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>Includes up to 2 live covers or 1 artificial insemination (AI)</li>
                      <li>Requires a negative Brucellosis test from the female within 10 days before breeding</li>
                      <li>If no confirmed pregnancy occurs, one free rebreeding is offered within 12 months</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-2" className="bg-white shadow-lg rounded-lg border border-transparent">
                  <AccordionTrigger className="px-6 py-4 text-left text-lg font-serif text-primary hover:no-underline">⚖️ Optional Fee Arrangements</AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-2 text-text-secondary text-base leading-relaxed">
                    <p>We are happy to work with experienced breeders or repeat customers on alternative terms:</p>
                    <ul className="list-disc list-inside mt-2 space-y-1">
                      <li>Pick of the Litter (in lieu of cash fee)</li>
                      <li>Stud Fee + Pick Puppy (hybrid agreement)</li>
                      <li>Per-Puppy Fee (upon live birth – requires written agreement)</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                 <AccordionItem value="item-3" className="bg-white shadow-lg rounded-lg border border-transparent">
                  <AccordionTrigger className="px-6 py-4 text-left text-lg font-serif text-primary hover:no-underline">📝 Terms & Conditions</AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-2 text-text-secondary text-base leading-relaxed">
                    <ul className="list-disc list-inside space-y-2">
                        <li>The female must be purebred and healthy, with all vaccinations up to date</li>
                        <li>Brucellosis testing is mandatory to protect our stud dogs</li>
                        <li>AI collections and shipped semen may be available with additional vet and transport fees</li>
                        <li>All breedings must be accompanied by a signed Stud Service Agreement</li>
                        <li>We reserve the right to refuse service to any female based on health, temperament, or incompatibility</li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="item-4" className="bg-white shadow-lg rounded-lg border border-transparent">
                  <AccordionTrigger className="px-6 py-4 text-left text-lg font-serif text-primary hover:no-underline">🚚 Travel & Additional Fees</AccordionTrigger>
                  <AccordionContent className="px-6 pb-6 pt-2 text-text-secondary text-base leading-relaxed">
                     <p>Stud services are typically done at our location unless otherwise arranged. We offer transport for an additional fee:</p>
                     <DeliveryCalculator calculationType="stud" />
                  </AccordionContent>
                </AccordionItem>
             </Accordion>
          </div>
        </section>

         <section className="content-section">
          <div className="container mx-auto text-center max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Mail size={48} className="mx-auto mb-4 text-primary" />
              <h2 className="text-3xl font-serif mb-4">📩 Contact & Booking</h2>
              <p className="text-text-secondary mb-6">
                To request our stud services, please email us with the following information. Once approved, we’ll coordinate dates and finalize the contract. Thank you for considering Southwest Virginia Chihuahua — where quality, temperament, and health come first.
              </p>
              <div className="card p-6 text-left bg-accent/10">
                <ul className="list-none space-y-2 text-text-primary">
                  <li className="flex items-start"><FileText size={18} className="mr-3 mt-1 text-primary flex-shrink-0" />Your female’s full name and registration info</li>
                  <li className="flex items-start"><FileText size={18} className="mr-3 mt-1 text-primary flex-shrink-0" />A copy of her pedigree and health records</li>
                  <li className="flex items-start"><ShieldCheck size={18} className="mr-3 mt-1 text-primary flex-shrink-0" />A recent Brucellosis test (within 10 days of planned breeding)</li>
                </ul>
              </div>
              <Button as="a" href="mailto:studs@swvachihuahua.com" size="lg" className="btn-primary mt-8">
                Email Us to Inquire
              </Button>
            </motion.div>
          </div>
        </section>

      </motion.div>
    </>
  );
};

export default StudServicesPage;
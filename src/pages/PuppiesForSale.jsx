import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import PuppyCard from '@/components/puppies/PuppyCard';
import PuppyFilter from '@/components/puppies/PuppyFilter';
import QualityInfo from '@/components/puppies/QualityInfo';

const PuppiesForSale = () => {
  const { toast } = useToast();
  const [selectedFilter, setSelectedFilter] = useState('all');

  const handleInquiry = (puppyName) => {
    toast({
      title: "🚧 Inquiry Feature Coming Soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const puppies = [
    { id: 1, name: "Princess Bella", gender: "Female", age: "8 weeks", weight: "2.5 lbs", color: "Chocolate & Tan", price: "$1,200", quality: "pet", description: "Sweet and playful little princess...", available: true, image: "..." },
    { id: 2, name: "Champion Max", gender: "Male", age: "10 weeks", weight: "3.1 lbs", color: "Black & White", price: "$1,500", quality: "show", description: "Exceptional show quality male...", available: true, image: "..." },
    { id: 3, name: "Luna Belle", gender: "Female", age: "9 weeks", weight: "2.8 lbs", color: "Cream", price: "$1,300", quality: "pet", description: "Gentle and loving cream-colored beauty.", available: true, image: "..." },
    { id: 4, name: "Tiny Rocky", gender: "Male", age: "7 weeks", weight: "2.2 lbs", color: "Fawn", price: "$1,150", quality: "pet", description: "Tiny but mighty!", available: false, image: "..." },
    { id: 5, name: "Royal Daisy", gender: "Female", age: "11 weeks", weight: "3.5 lbs", color: "Tri-color", price: "$1,600", quality: "show", description: "Stunning show quality tri-color girl.", available: true, image: "..." },
    { id: 6, name: "Charlie Red", gender: "Male", age: "8 weeks", weight: "2.7 lbs", color: "Red", price: "$1,200", quality: "pet", description: "Gorgeous red coat with a sweet disposition.", available: true, image: "..." },
    { id: 7, name: "Duchess Sophie", gender: "Female", age: "9 weeks", weight: "2.9 lbs", color: "Blue & Tan", price: "$1,800", quality: "show", description: "Rare blue and tan coloring.", available: true, image: "..." },
    { id: 8, name: "Buddy Bear", gender: "Male", age: "6 weeks", weight: "2.0 lbs", color: "Sable", price: "$1,100", quality: "pet", description: "Adorable sable boy.", available: true, image: "..." }
  ];

  const filteredPuppies = selectedFilter === 'all' 
    ? puppies 
    : puppies.filter(puppy => puppy.quality === selectedFilter);

  return (
    <>
      <Helmet>
        <title>Chihuahua Puppies for Sale SWVA - SWVA Chihuahua | Premium Puppies</title>
        <meta name="description" content="Beautiful Chihuahua puppies for sale in Southwest Virginia. Pet and show quality puppies available. Health guaranteed, well-socialized, and ready for loving homes." />
      </Helmet>

      <div className="pt-16">
        <section className="py-20 bg-gradient-to-br from-pink-50 to-purple-50 hero-pattern">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="space-y-6">
              <h1 className="font-display text-5xl lg:text-6xl font-bold leading-tight">
                <span className="gradient-text">Chihuahua Puppies</span><br /><span className="text-gray-800">for Sale in SWVA</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Discover your perfect Chihuahua companion from our carefully bred puppies in Southwest Virginia. We offer both pet quality and show quality puppies, all raised with love and exceptional care.
              </p>
            </motion.div>
          </div>
        </section>

        <PuppyFilter selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} />

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredPuppies.map((puppy, index) => (
                <PuppyCard key={puppy.id} puppy={puppy} index={index} onInquire={handleInquiry} />
              ))}
            </div>
            {filteredPuppies.length === 0 && (
              <div className="text-center py-12">
                <p className="text-xl text-gray-600">No puppies match your current filter.</p>
                <Button onClick={() => setSelectedFilter('all')} className="mt-4 btn-gradient text-white">View All Puppies</Button>
              </div>
            )}
          </div>
        </section>

        <QualityInfo />

        <section className="py-20 bg-gradient-to-br from-pink-600 to-purple-700 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="space-y-4">
              <h2 className="font-display text-4xl lg:text-5xl font-bold">Ready to Welcome Your New Family Member?</h2>
              <p className="text-xl opacity-90 max-w-2xl mx-auto">
                Contact us today to learn more about our available puppies or to schedule a visit. We're here to help you find the perfect Chihuahua companion!
              </p>
            </motion.div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-pink-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold rounded-full" onClick={() => handleInquiry('contact')}>Contact Us Today</Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-3 text-lg font-semibold rounded-full" onClick={() => handleInquiry('visit')}>Schedule a Visit</Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default PuppiesForSale;
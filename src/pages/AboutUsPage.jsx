import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Users, Heart, Dna, ShieldCheck, Home, BookOpen, Star, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabaseClient';

const AboutUsPage = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('page_content')
        .select('content')
        .eq('page_name', 'about_us')
        .single();
      
      if (error) {
        console.error('Error fetching about us page content:', error);
      } else if (data) {
        setContent(data.content);
      }
      setLoading(false);
    };
    fetchContent();
  }, []);

  const coreValues = [
    { icon: <Heart size={32} className="text-primary" />, title: "Compassion", description: "Every puppy is raised with love, patience, and gentleness — as if they were staying with us forever. We care deeply about our animals and the families they join." },
    { icon: <Dna size={32} className="text-primary" />, title: "Health", description: "We uphold the highest standards for health through genetic testing, preventative care, and lifelong education. Our puppies come with a health guarantee and veterinary-backed care." },
    { icon: <ShieldCheck size={32} className="text-primary" />, title: "Transparency", description: "We believe in open, honest communication. From policies to health records, we ensure you know exactly how your puppy has been raised and what to expect every step of the way." },
    { icon: <Home size={32} className="text-primary" />, title: "Family-Focused", description: "Our puppies are part of the family from day one. We prioritize socialization, early potty training, and gentle handling to ease their transition into your home." },
    { icon: <BookOpen size={32} className="text-primary" />, title: "Education", description: "We empower our adopters with the knowledge they need to confidently care for their Chihuahua. We provide written guides, support resources, and continued access to our team." },
    { icon: <Star size={32} className="text-primary" />, title: "Excellence", description: "We strive for excellence in everything we do — from our breeding decisions to customer service. We are proud to uphold a reputation for integrity, professionalism, and quality." }
  ];

  const renderContent = (contentData, fallback) => {
    if (loading) {
      return <Loader2 className="animate-spin" />;
    }
    return contentData || fallback;
  };

  return (
    <>
      <Helmet>
        <title>About Us - Southwest Virginia Chihuahua | Our Story and Values</title>
        <meta name="description" content="Learn about Southwest Virginia Chihuahua, our passion for breeding exceptional Chihuahuas, our ethical practices, and our commitment to health and quality in Southwest Virginia." />
      </Helmet>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <section className="py-16 md:py-24 bg-gradient-to-b from-secondary/20 to-background">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Users size={64} className="mx-auto mb-4 text-primary" />
              <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">{renderContent(content?.header_title, 'Our Story')}</h1>
              <p className="text-lg md:text-xl max-w-3xl mx-auto" style={{ color: '#000000' }}>
                {renderContent(content?.header_subtitle, "Southwest Virginia Chihuahua was born from a deep love for this enchanting breed and a desire to share their unique joy with others.")}
              </p>
            </motion.div>
          </div>
        </section>

        <section className="content-section">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <img 
                  alt="Close-up of a Chihuahua puppy looking curious"
                  className="rounded-xl shadow-2xl w-full h-auto max-h-[500px] object-cover"
                  src="https://images.unsplash.com/photo-1538666900070-f872f692177d" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <h2 className="text-3xl md:text-4xl font-serif text-primary mb-6">{renderContent(content?.meet_the_breeders_title, 'Meet the Breeders')}</h2>
                <div className="space-y-4" style={{ color: '#000000' }}>
                  {loading ? <Loader2 className="animate-spin" /> : 
                    (content?.meet_the_breeders_content || "Content loading...").split('\n\n').map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))
                  }
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        
        <section className="content-section content-section-alt">
          <div className="container mx-auto px-4">
            <div className="section-title">
              <h2 className="text-3xl md:text-4xl font-serif">Our Core Values</h2>
              <p className="mt-4 text-lg" style={{ color: '#000000' }}>Guiding principles that shape everything we do.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {coreValues.map((value, index) => (
                <motion.div 
                  key={value.title} 
                  className="card text-center p-6"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex justify-center mb-4">{value.icon}</div>
                  <h3 className="text-xl font-serif text-primary mb-2">{value.title}</h3>
                  <p className="text-sm" style={{ color: '#000000' }}>{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section bg-gradient-to-r from-primary to-accent text-white">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-serif mb-6">Interested in a Southwest Virginia Chihuahua Puppy?</h2>
              <p className="text-lg md:text-xl text-secondary max-w-xl mx-auto mb-10 opacity-90">
                We'd love to hear from you! Learn about our available puppies or the application process.
              </p>
              <div className="space-x-0 space-y-4 sm:space-x-4 sm:space-y-0">
                 <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100">
                  <Link to="/available-puppies">View Our Puppies</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
                  <Link to="/application">Adoption Application</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </motion.div>
    </>
  );
};

export default AboutUsPage;
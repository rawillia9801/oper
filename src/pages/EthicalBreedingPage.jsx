import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { HeartHandshake, Dna, Home, BookOpen } from 'lucide-react';

const EthicalBreedingPage = () => {
  return (
    <>
      <Helmet>
        <title>Ethical Breeding Practices - Southwest Virginia Chihuahua</title>
        <meta name="description" content="Learn about our ethical breeding standards at Southwest Virginia Chihuahua. We prioritize health, temperament, and well-being in every step of our process." />
      </Helmet>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <section className="py-16 md:py-24 bg-gradient-to-b from-primary/10 to-background">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <HeartHandshake size={64} className="mx-auto mb-4 text-primary" />
              <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Our Ethical Breeding Commitment</h1>
              <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
                Raising exceptional companions with responsibility, integrity, and love.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="content-section">
          <div className="container mx-auto px-4 max-w-4xl">
            <motion.div
              className="prose lg:prose-xl max-w-none"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <h2 className="text-3xl font-serif text-primary">More Than Just Breeding</h2>
              <p className="text-text-secondary">
                At Southwest Virginia Chihuahua, "ethical breeding" isn't just a phrase—it's the foundation of everything we do. It's a promise to our dogs, our puppies, and to you, our future families. Our commitment goes beyond simply producing puppies; it's about nurturing happy, healthy, and well-adjusted Chihuahuas who will be cherished family members for life.
              </p>

              <div className="space-y-10 my-12">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                    <Dna className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif text-primary mt-0">Health & Genetic Integrity</h3>
                    <p className="text-text-secondary text-base">We conduct thorough health screenings and genetic testing on our parent dogs to minimize the risk of hereditary conditions. We make breeding decisions based on health, temperament, and conformation to the breed standard, never sacrificing one for the other.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                    <Home className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif text-primary mt-0">A Loving Home Environment</h3>
                    <p className="text-text-secondary text-base">Our dogs are not kennel dogs; they are part of our family. Puppies are raised underfoot in our home, where they are exposed to the daily sights and sounds of family life. This early socialization is crucial for developing confident and friendly temperaments.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-serif text-primary mt-0">Lifetime Support & Education</h3>
                    <p className="text-text-secondary text-base">Our responsibility doesn't end when a puppy leaves our care. We provide comprehensive resources and are committed to being a source of support for the lifetime of your dog. We also have a strict return policy, ensuring no dog we breed ever ends up in a shelter.</p>
                  </div>
                </div>
              </div>
              
              <h3 className="text-2xl font-serif text-primary">Our Screening Process</h3>
              <p className="text-text-secondary">
                We are dedicated to placing our puppies in the best possible homes. Our application and screening process is designed to ensure that prospective families are prepared for the commitment of owning a Chihuahua. We believe that a successful placement is a partnership, and we work closely with you to find the perfect match.
              </p>
            </motion.div>
          </div>
        </section>
      </motion.div>
    </>
  );
};

export default EthicalBreedingPage;
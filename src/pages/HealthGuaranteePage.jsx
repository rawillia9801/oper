import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ShieldCheck, Heart, Stethoscope, FileText } from 'lucide-react';

const HealthGuaranteePage = () => {
  return (
    <>
      <Helmet>
        <title>Health Guarantee - Southwest Virginia Chihuahua</title>
        <meta name="description" content="Our comprehensive health guarantee ensures your new Chihuahua puppy has the best possible start in life. Learn about our commitment to health and wellness." />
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
              <ShieldCheck size={64} className="mx-auto mb-4 text-primary" />
              <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Our Health Guarantee</h1>
              <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
                Our commitment to your puppy's health and your peace of mind.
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
              <h2 className="text-3xl font-serif text-primary">Our Promise to You</h2>
              <p className="text-text-secondary">
                At Southwest Virginia Chihuahua, the health and well-being of our puppies is our highest priority. We stand behind the quality of our breeding program with a comprehensive health guarantee designed to protect both your new companion and your investment. We believe that a healthy puppy is a happy puppy, and our guarantee reflects that conviction.
              </p>

              <div className="grid md:grid-cols-2 gap-8 my-12">
                <div className="card p-6">
                  <div className="flex items-center mb-3">
                    <Stethoscope className="w-8 h-8 text-accent mr-3" />
                    <h3 className="text-xl font-serif text-primary m-0">Veterinarian Certified</h3>
                  </div>
                  <p className="text-text-secondary text-sm">Each puppy undergoes a thorough examination by our licensed veterinarian before going home. You will receive a copy of this health certificate, detailing their current condition, vaccinations, and deworming schedule.</p>
                </div>
                <div className="card p-6">
                  <div className="flex items-center mb-3">
                    <Heart className="w-8 h-8 text-accent mr-3" />
                    <h3 className="text-xl font-serif text-primary m-0">Genetic Health Guarantee</h3>
                  </div>
                  <p className="text-text-secondary text-sm">We guarantee our puppies against life-threatening congenital defects for one year from the date of birth. Our responsible breeding practices and health testing of our parent dogs minimize these risks.</p>
                </div>
              </div>
              
              <h3 className="text-2xl font-serif text-primary">Your Responsibilities</h3>
              <p className="text-text-secondary">
                To ensure the validity of our health guarantee, we require that you take your new puppy to a licensed veterinarian for a check-up within 72 hours of receiving them. This initial visit confirms the puppy's health upon arrival and establishes a relationship with your vet. A copy of this examination must be sent to us.
              </p>
              
              <h3 className="text-2xl font-serif text-primary">The Full Picture</h3>
              <p className="text-text-secondary">
                This page provides a summary of our commitment. The complete, detailed health guarantee is included in our official adoption contract. We encourage all prospective buyers to read it thoroughly and ask any questions they may have. We are dedicated to complete transparency and want you to feel confident and informed.
              </p>

              <div className="mt-12 bg-accent/10 p-6 rounded-lg flex items-start">
                <FileText className="w-10 h-10 text-primary mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-serif text-primary text-lg">Official Documentation</h4>
                  <p className="text-text-secondary text-sm">Our full health guarantee, including all terms and conditions, is provided within the official adoption contract. Transparency is key to a trusted relationship.</p>
                </div>
              </div>

            </motion.div>
          </div>
        </section>
      </motion.div>
    </>
  );
};

export default HealthGuaranteePage;
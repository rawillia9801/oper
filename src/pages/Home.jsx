import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Star, Award, Shield, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const Home = () => {
  const { toast } = useToast();

  const handleFeatureClick = () => {
    toast({
      title: "🚧 Feature Coming Soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <>
      <Helmet>
        <title>SWVA Chihuahua - Premium Chihuahua Breeder in Southwest Virginia</title>
        <meta name="description" content="Premium Chihuahua breeder in Southwest Virginia. Healthy, loving puppies with exceptional temperaments and quality bloodlines. Find your perfect companion today!" />
      </Helmet>

      <div className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center hero-pattern overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-50/80 to-purple-50/80"></div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-flex items-center space-x-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium"
                  >
                    <Award className="w-4 h-4" />
                    <span>Premium Chihuahua Breeder</span>
                  </motion.div>
                  
                  <h1 className="font-display text-5xl lg:text-7xl font-bold leading-tight">
                    <span className="gradient-text">Exceptional</span>
                    <br />
                    Chihuahua
                    <br />
                    <span className="text-gray-800">Companions</span>
                  </h1>
                  
                  <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                    Discover your perfect furry friend from our carefully bred Chihuahuas in Southwest Virginia. 
                    Raised with love, health-tested, and ready to bring joy to your family.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/available-puppies">
                    <Button className="btn-gradient text-white px-8 py-3 text-lg font-semibold rounded-full group">
                      View Available Puppies
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Link to="/about-us-chihuahua-puppies-swva">
                    <Button variant="outline" className="px-8 py-3 text-lg font-semibold rounded-full border-2 border-pink-500 text-pink-600 hover:bg-pink-50">
                      Learn About Us
                    </Button>
                  </Link>
                </div>

                <div className="flex items-center space-x-8 pt-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gray-800">15+</div>
                    <div className="text-sm text-gray-600">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gray-800">200+</div>
                    <div className="text-sm text-gray-600">Happy Families</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gray-800">100%</div>
                    <div className="text-sm text-gray-600">Health Guarantee</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="relative z-10 floating-animation">
                  <img  
                    alt="Adorable Chihuahua puppy with big eyes"
                    className="w-full h-auto rounded-3xl shadow-2xl"
                   src="https://images.unsplash.com/photo-1655368068023-514021b827f8" />
                </div>
                
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full pulse-glow"></div>
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-20"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center space-y-4 mb-16"
            >
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-800">
                Why Choose <span className="gradient-text">SWVA Chihuahua</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We're committed to breeding healthy, well-socialized Chihuahuas that make perfect family companions.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Heart,
                  title: "Raised with Love",
                  description: "Every puppy is raised in our home with constant love, attention, and socialization."
                },
                {
                  icon: Shield,
                  title: "Health Guaranteed",
                  description: "All puppies come with health certificates and comprehensive health guarantees."
                },
                {
                  icon: Star,
                  title: "Champion Bloodlines",
                  description: "Our breeding dogs come from champion bloodlines with excellent temperaments."
                },
                {
                  icon: Award,
                  title: "15+ Years Experience",
                  description: "Decades of experience in breeding exceptional Chihuahuas with care and expertise."
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center space-y-4 p-6 rounded-2xl glass-effect card-hover cursor-pointer"
                  onClick={handleFeatureClick}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Preview */}
        <section className="py-20 bg-gradient-to-br from-pink-50 to-purple-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center space-y-4 mb-16"
            >
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-800">
                Meet Our <span className="gradient-text">Adorable Puppies</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Take a look at some of our beautiful Chihuahua puppies who are looking for their forever homes.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {[
                "Tiny Chihuahua puppy with beautiful coat patterns",
                "Playful Chihuahua puppy in a garden setting",
                "Sweet Chihuahua puppy with expressive dark eyes",
                "Adorable Chihuahua puppy sitting on soft blankets",
                "Curious Chihuahua puppy exploring outdoors",
                "Sleepy Chihuahua puppy in a cozy bed"
              ].map((description, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card-hover rounded-2xl overflow-hidden shadow-lg"
                >
                  <img  
                    alt={`Chihuahua puppy ${index + 1}`}
                    className="w-full h-64 object-cover"
                   src="https://images.unsplash.com/photo-1580894897591-ff1e18c89183" />
                </motion.div>
              ))}
            </div>

            <div className="text-center">
              <Link to="/available-puppies">
                <Button className="btn-gradient text-white px-8 py-3 text-lg font-semibold rounded-full">
                  View All Available Puppies
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-pink-600 to-purple-700 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h2 className="font-display text-4xl lg:text-5xl font-bold">
                Ready to Find Your Perfect Companion?
              </h2>
              <p className="text-xl opacity-90 max-w-2xl mx-auto">
                Start your journey to finding the perfect Chihuahua puppy today. 
                Fill out our application and let us help you find your new best friend.
              </p>
            </motion.div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/application">
                <Button className="bg-white text-pink-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold rounded-full">
                  Apply for a Puppy
                </Button>
              </Link>
              <Link to="/about-us-chihuahua-puppies-swva">
                <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-3 text-lg font-semibold rounded-full">
                  Learn More About Us
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
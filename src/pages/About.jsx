import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Heart, Award, Users, Shield, Star, Clock } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const About = () => {
  const { toast } = useToast();

  const handleClick = () => {
    toast({
      title: "🚧 Feature Coming Soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <>
      <Helmet>
        <title>About Us - SWVA Chihuahua | Premium Chihuahua Breeder Southwest Virginia</title>
        <meta name="description" content="Learn about SWVA Chihuahua, a dedicated family-owned breeder in Southwest Virginia with 15+ years of experience raising healthy, loving Chihuahua puppies." />
      </Helmet>

      <div className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-pink-50 to-purple-50 hero-pattern">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <h1 className="font-display text-5xl lg:text-6xl font-bold leading-tight">
                    <span className="gradient-text">Our Story</span>
                    <br />
                    <span className="text-gray-800">& Passion</span>
                  </h1>
                  
                  <p className="text-xl text-gray-600 leading-relaxed">
                    For over 15 years, we've been dedicated to breeding exceptional Chihuahuas 
                    in the heart of Southwest Virginia. Our journey began with a simple love 
                    for these amazing little companions and has grown into a lifelong commitment 
                    to excellence.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4 glass-effect rounded-xl">
                    <div className="text-3xl font-bold text-pink-600">15+</div>
                    <div className="text-sm text-gray-600">Years Experience</div>
                  </div>
                  <div className="text-center p-4 glass-effect rounded-xl">
                    <div className="text-3xl font-bold text-purple-600">200+</div>
                    <div className="text-sm text-gray-600">Happy Families</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="relative z-10">
                  <img  
                    alt="Family with their beloved Chihuahuas"
                    className="w-full h-auto rounded-3xl shadow-2xl"
                   src="https://images.unsplash.com/photo-1590844647538-5ddcdc65cea9" />
                </div>
                
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full pulse-glow"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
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
                Our <span className="gradient-text">Core Values</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything we do is guided by our commitment to excellence, health, and the wellbeing of our dogs and their future families.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Heart,
                  title: "Love & Care",
                  description: "Every puppy is raised with unconditional love in our family home, ensuring they're well-socialized and ready for their new families."
                },
                {
                  icon: Shield,
                  title: "Health First",
                  description: "We prioritize health above all else, with comprehensive health testing, veterinary care, and health guarantees for every puppy."
                },
                {
                  icon: Star,
                  title: "Quality Breeding",
                  description: "Our breeding program focuses on temperament, health, and conformation, using only the finest bloodlines and champion genetics."
                },
                {
                  icon: Users,
                  title: "Family Focus",
                  description: "We believe in building lasting relationships with our puppy families and providing ongoing support throughout your dog's life."
                },
                {
                  icon: Award,
                  title: "Excellence",
                  description: "We strive for excellence in everything we do, from our breeding practices to customer service and puppy care."
                },
                {
                  icon: Clock,
                  title: "Lifetime Support",
                  description: "Our commitment doesn't end when you take your puppy home. We're here to support you throughout your dog's entire life."
                }
              ].map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center space-y-4 p-6 rounded-2xl glass-effect card-hover cursor-pointer"
                  onClick={handleClick}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Facility Section */}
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
                Our <span className="gradient-text">Home & Facility</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Take a look at where our puppies are raised with love and care in Southwest Virginia.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <h3 className="font-display text-3xl font-bold text-gray-800">
                  A Home Environment
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Our Chihuahuas aren't raised in kennels - they're part of our family. 
                  Every puppy grows up in our home, experiencing daily life with children, 
                  other pets, and all the sounds and experiences that will help them 
                  transition smoothly to their new families.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  We believe this early socialization is crucial for developing 
                  well-adjusted, confident puppies who will thrive in their new homes.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="card-hover rounded-2xl overflow-hidden shadow-lg"
              >
                <img  
                  alt="Cozy home environment where puppies are raised"
                  className="w-full h-80 object-cover"
                 src="https://images.unsplash.com/photo-1596739096279-476d461f996d" />
              </motion.div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                "Clean, spacious puppy play area with toys and comfort items",
                "Outdoor secure play yard where puppies can explore safely",
                "Veterinary care area with health monitoring equipment"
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
                    alt={`Facility image ${index + 1}`}
                    className="w-full h-64 object-cover"
                   src="https://images.unsplash.com/photo-1580894897591-ff1e18c89183" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Meet the Team Section */}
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
                Meet <span className="gradient-text">Our Team</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                The passionate people behind SWVA Chihuahua who make it all possible.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  name: "Sarah Johnson",
                  role: "Head Breeder & Owner",
                  description: "With 15+ years of experience, Sarah leads our breeding program with passion and expertise."
                },
                {
                  name: "Mike Johnson",
                  role: "Co-Owner & Facility Manager",
                  description: "Mike ensures our facilities are always clean, safe, and perfect for raising healthy puppies."
                },
                {
                  name: "Dr. Emily Chen",
                  role: "Veterinary Partner",
                  description: "Our trusted veterinary partner who ensures the health and wellbeing of all our dogs."
                }
              ].map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center space-y-4 p-6 rounded-2xl glass-effect card-hover cursor-pointer"
                  onClick={handleClick}
                >
                  <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full mx-auto flex items-center justify-center">
                    <Users className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
                  <p className="text-pink-600 font-semibold">{member.role}</p>
                  <p className="text-gray-600">{member.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
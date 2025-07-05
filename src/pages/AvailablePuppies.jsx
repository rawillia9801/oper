import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Heart, Calendar, Weight, Palette, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const AvailablePuppies = () => {
  const { toast } = useToast();
  const [selectedPuppy, setSelectedPuppy] = useState(null);

  const handleInquiry = (puppyName) => {
    toast({
      title: "🚧 Inquiry Feature Coming Soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const puppies = [
    {
      id: 1,
      name: "Bella",
      gender: "Female",
      age: "8 weeks",
      weight: "2.5 lbs",
      color: "Chocolate & Tan",
      price: "$1,200",
      description: "Sweet and playful little girl with a beautiful chocolate coat. She loves to cuddle and is great with children.",
      available: true,
      image: "Adorable chocolate and tan Chihuahua puppy with big expressive eyes"
    },
    {
      id: 2,
      name: "Max",
      gender: "Male",
      age: "10 weeks",
      weight: "3.1 lbs",
      color: "Black & White",
      price: "$1,100",
      description: "Energetic and confident little boy with striking black and white markings. Very social and loves to play.",
      available: true,
      image: "Playful black and white Chihuahua puppy in an outdoor setting"
    },
    {
      id: 3,
      name: "Luna",
      gender: "Female",
      age: "9 weeks",
      weight: "2.8 lbs",
      color: "Cream",
      price: "$1,300",
      description: "Gentle and loving cream-colored beauty. She has a calm temperament and loves to be held.",
      available: true,
      image: "Beautiful cream-colored Chihuahua puppy sitting gracefully"
    },
    {
      id: 4,
      name: "Rocky",
      gender: "Male",
      age: "7 weeks",
      weight: "2.2 lbs",
      color: "Fawn",
      price: "$1,150",
      description: "Tiny but mighty! This little fawn boy has a big personality and loves attention.",
      available: false,
      image: "Small fawn Chihuahua puppy with alert ears and bright eyes"
    },
    {
      id: 5,
      name: "Daisy",
      gender: "Female",
      age: "11 weeks",
      weight: "3.5 lbs",
      color: "Tri-color",
      price: "$1,250",
      description: "Beautiful tri-color girl with excellent markings. She's well-socialized and ready for her forever home.",
      available: true,
      image: "Stunning tri-color Chihuahua puppy with perfect markings"
    },
    {
      id: 6,
      name: "Charlie",
      gender: "Male",
      age: "8 weeks",
      weight: "2.7 lbs",
      color: "Red",
      price: "$1,200",
      description: "Gorgeous red coat with a sweet disposition. Charlie loves to explore and is very curious about everything.",
      available: true,
      image: "Handsome red Chihuahua puppy exploring in a garden"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Available Puppies - SWVA Chihuahua | Chihuahua Puppies for Sale</title>
        <meta name="description" content="View our available Chihuahua puppies for sale in Southwest Virginia. Healthy, well-socialized puppies ready for their forever homes. Contact us today!" />
      </Helmet>

      <div className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-pink-50 to-purple-50 hero-pattern">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h1 className="font-display text-5xl lg:text-6xl font-bold leading-tight">
                <span className="gradient-text">Available</span>
                <br />
                <span className="text-gray-800">Puppies</span>
              </h1>
              
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Meet our adorable Chihuahua puppies who are ready to find their forever homes. 
                Each puppy is health-tested, well-socialized, and comes with a health guarantee.
              </p>

              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <div className="bg-white/80 px-4 py-2 rounded-full">
                  <span className="font-semibold text-pink-600">✓</span> Health Guaranteed
                </div>
                <div className="bg-white/80 px-4 py-2 rounded-full">
                  <span className="font-semibold text-pink-600">✓</span> Vet Checked
                </div>
                <div className="bg-white/80 px-4 py-2 rounded-full">
                  <span className="font-semibold text-pink-600">✓</span> Well Socialized
                </div>
                <div className="bg-white/80 px-4 py-2 rounded-full">
                  <span className="font-semibold text-pink-600">✓</span> Ready to Go Home
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Puppies Grid */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {puppies.map((puppy, index) => (
                <motion.div
                  key={puppy.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`bg-white rounded-2xl shadow-lg overflow-hidden card-hover ${
                    !puppy.available ? 'opacity-75' : ''
                  }`}
                >
                  <div className="relative">
                    <img  
                      alt={`${puppy.name} - ${puppy.color} Chihuahua puppy`}
                      className="w-full h-64 object-cover"
                     src="https://images.unsplash.com/photo-1587800745068-3bb1c3200551" />
                    
                    <div className="absolute top-4 right-4">
                      {puppy.available ? (
                        <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                          Available
                        </span>
                      ) : (
                        <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                          Reserved
                        </span>
                      )}
                    </div>

                    <div className="absolute top-4 left-4">
                      <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                        <span className="text-2xl font-bold gradient-text">{puppy.price}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-2xl font-bold text-gray-800">{puppy.name}</h3>
                      <Heart className="w-6 h-6 text-pink-500" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-pink-500" />
                        <span className="text-gray-600">{puppy.age}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Weight className="w-4 h-4 text-pink-500" />
                        <span className="text-gray-600">{puppy.weight}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Palette className="w-4 h-4 text-pink-500" />
                        <span className="text-gray-600">{puppy.color}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-600 font-semibold">{puppy.gender}</span>
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed">
                      {puppy.description}
                    </p>

                    <div className="flex gap-2">
                      <Button 
                        className={`flex-1 ${
                          puppy.available 
                            ? 'btn-gradient text-white' 
                            : 'bg-gray-400 text-white cursor-not-allowed'
                        }`}
                        onClick={() => puppy.available && handleInquiry(puppy.name)}
                        disabled={!puppy.available}
                      >
                        {puppy.available ? 'Inquire Now' : 'Reserved'}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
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
                Ready to Meet Your New Best Friend?
              </h2>
              <p className="text-xl opacity-90 max-w-2xl mx-auto">
                Contact us today to schedule a visit or learn more about our available puppies. 
                We're here to help you find the perfect companion!
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="flex items-center justify-center space-x-3 p-4 glass-effect rounded-xl cursor-pointer"
                onClick={() => handleInquiry('phone')}
              >
                <Phone className="w-6 h-6" />
                <div>
                  <div className="font-semibold">Call Us</div>
                  <div className="text-sm opacity-90">(540) 555-0123</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="flex items-center justify-center space-x-3 p-4 glass-effect rounded-xl cursor-pointer"
                onClick={() => handleInquiry('email')}
              >
                <Mail className="w-6 h-6" />
                <div>
                  <div className="font-semibold">Email Us</div>
                  <div className="text-sm opacity-90">info@swvachihuahua.com</div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AvailablePuppies;
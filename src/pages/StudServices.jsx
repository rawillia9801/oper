import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Award, Heart, Star, Shield, Calendar, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const StudServices = () => {
  const { toast } = useToast();

  const handleInquiry = () => {
    toast({
      title: "🚧 Stud Service Inquiry Coming Soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <>
      <Helmet>
        <title>Stud Services - SWVA Chihuahua | Champion Bloodline Chihuahua Stud Dogs</title>
        <meta name="description" content="Professional stud services with champion bloodline Chihuahua males. Health tested, proven producers with excellent temperaments in Southwest Virginia." />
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
                    <span className="gradient-text">Premium</span>
                    <br />
                    <span className="text-gray-800">Stud Services</span>
                  </h1>
                  
                  <p className="text-xl text-gray-600 leading-relaxed">
                    Enhance your breeding program with our exceptional champion bloodline males. 
                    Our stud dogs are health tested, proven producers, and possess outstanding 
                    temperaments that consistently produce quality offspring.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="bg-white/80 px-4 py-2 rounded-full flex items-center space-x-2">
                    <Award className="w-4 h-4 text-pink-600" />
                    <span className="font-semibold">Champion Bloodlines</span>
                  </div>
                  <div className="bg-white/80 px-4 py-2 rounded-full flex items-center space-x-2">
                    <Shield className="w-4 h-4 text-pink-600" />
                    <span className="font-semibold">Health Tested</span>
                  </div>
                  <div className="bg-white/80 px-4 py-2 rounded-full flex items-center space-x-2">
                    <Star className="w-4 h-4 text-pink-600" />
                    <span className="font-semibold">Proven Producers</span>
                  </div>
                </div>

                <Button 
                  className="btn-gradient text-white px-8 py-3 text-lg font-semibold rounded-full"
                  onClick={handleInquiry}
                >
                  Inquire About Stud Services
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="relative z-10">
                  <img  
                    alt="Champion Chihuahua stud dog with excellent conformation"
                    className="w-full h-auto rounded-3xl shadow-2xl"
                   src="https://images.unsplash.com/photo-1607386176712-d8baeb6178a7" />
                </div>
                
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full pulse-glow"></div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Our Stud Dogs */}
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
                Meet Our <span className="gradient-text">Stud Dogs</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our carefully selected males represent the finest in Chihuahua breeding, 
                combining excellent conformation, temperament, and proven genetics.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  name: "Champion Zeus",
                  age: "3 years",
                  weight: "4.5 lbs",
                  color: "Chocolate & Tan",
                  achievements: "AKC Champion, Multiple Best in Show",
                  description: "Zeus is our premier stud with an exceptional temperament and outstanding conformation. He consistently produces beautiful, healthy puppies.",
                  image: "Magnificent chocolate and tan Chihuahua champion male in show stance"
                },
                {
                  name: "Royal Prince",
                  age: "4 years",
                  weight: "5.2 lbs",
                  color: "Blue & White",
                  achievements: "Grand Champion, Top Producer",
                  description: "Prince brings rare blue genetics to our program. His offspring are known for their excellent temperaments and striking colors.",
                  image: "Stunning blue and white Chihuahua male with regal bearing"
                },
                {
                  name: "Mighty Max",
                  age: "2 years",
                  weight: "3.8 lbs",
                  color: "Red Sable",
                  achievements: "Young Champion, Rising Star",
                  description: "Max is our youngest stud with incredible potential. His compact size and perfect head type make him highly sought after.",
                  image: "Young red sable Chihuahua male with perfect proportions"
                }
              ].map((dog, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl overflow-hidden shadow-lg card-hover"
                >
                  <img  
                    alt={`${dog.name} - ${dog.color} Chihuahua stud dog`}
                    className="w-full h-64 object-cover"
                   src="https://images.unsplash.com/photo-1597092118522-7f441ec188f6" />

                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-2xl font-bold text-gray-800">{dog.name}</h3>
                      <Award className="w-6 h-6 text-pink-500" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-semibold text-gray-700">Age:</span>
                        <span className="text-gray-600 ml-2">{dog.age}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-700">Weight:</span>
                        <span className="text-gray-600 ml-2">{dog.weight}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="font-semibold text-gray-700">Color:</span>
                        <span className="text-gray-600 ml-2">{dog.color}</span>
                      </div>
                    </div>

                    <div className="bg-white/80 rounded-lg p-3">
                      <div className="font-semibold text-pink-600 text-sm mb-1">Achievements</div>
                      <div className="text-sm text-gray-600">{dog.achievements}</div>
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed">
                      {dog.description}
                    </p>

                    <Button 
                      className="w-full btn-gradient text-white"
                      onClick={handleInquiry}
                    >
                      Inquire About {dog.name}
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Services & Pricing */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center space-y-4 mb-16"
            >
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-800">
                Services & <span className="gradient-text">Pricing</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Professional stud services with comprehensive support throughout the breeding process.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Stud Service Options</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600">Natural Breeding</span>
                    <span className="font-bold text-lg">$800 - $1,200</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600">Artificial Insemination</span>
                    <span className="font-bold text-lg">$600 - $900</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600">Frozen Semen</span>
                    <span className="font-bold text-lg">$400 - $600</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-gray-600">Repeat Breeding</span>
                    <span className="font-bold text-lg text-pink-600">50% Off</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg"
              >
                <h3 className="text-2xl font-bold text-gray-800 mb-6">What's Included</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600">Health certificates & testing</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600">Breeding consultation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Heart className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600">Pregnancy support</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Star className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600">Puppy registration assistance</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Award className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600">Breeding contract</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600">Ongoing breeder support</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Requirements */}
        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center space-y-8"
            >
              <h2 className="font-display text-4xl lg:text-5xl font-bold text-gray-800">
                Breeding <span className="gradient-text">Requirements</span>
              </h2>
              
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Female Requirements</h3>
                <div className="grid md:grid-cols-2 gap-6 text-left">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-800">Health Requirements</h4>
                    <ul className="text-gray-600 space-y-2 text-sm">
                      <li>• Current health certificate from veterinarian</li>
                      <li>• Up-to-date vaccinations (DHPP, Rabies)</li>
                      <li>• Negative Brucellosis test (within 30 days)</li>
                      <li>• Heart clearance (if over 1 year old)</li>
                      <li>• Eye clearance (CERF or OFA)</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-800">Breeding Standards</h4>
                    <ul className="text-gray-600 space-y-2 text-sm">
                      <li>• AKC registered with breeding rights</li>
                      <li>• Minimum 18 months old for first breeding</li>
                      <li>• Good conformation and temperament</li>
                      <li>• No more than 6 litters lifetime</li>
                      <li>• Proper timing and progesterone testing</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Breeding Process</h3>
                <div className="grid md:grid-cols-4 gap-4 text-center">
                  <div className="space-y-2">
                    <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center mx-auto font-bold">1</div>
                    <h4 className="font-semibold text-gray-800">Initial Contact</h4>
                    <p className="text-sm text-gray-600">Discuss breeding goals and requirements</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center mx-auto font-bold">2</div>
                    <h4 className="font-semibold text-gray-800">Health Testing</h4>
                    <p className="text-sm text-gray-600">Complete all required health clearances</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center mx-auto font-bold">3</div>
                    <h4 className="font-semibold text-gray-800">Timing</h4>
                    <p className="text-sm text-gray-600">Coordinate optimal breeding timing</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center mx-auto font-bold">4</div>
                    <h4 className="font-semibold text-gray-800">Breeding</h4>
                    <p className="text-sm text-gray-600">Professional breeding service</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact CTA */}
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
                Ready to Enhance Your Breeding Program?
              </h2>
              <p className="text-xl opacity-90 max-w-2xl mx-auto">
                Contact us today to discuss how our champion stud dogs can improve your breeding program. 
                We're here to help you achieve your breeding goals.
              </p>
            </motion.div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                className="bg-white text-pink-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold rounded-full"
                onClick={handleInquiry}
              >
                Schedule Consultation
              </Button>
              <Button 
                variant="outline" 
                className="border-white text-white hover:bg-white/10 px-8 py-3 text-lg font-semibold rounded-full"
                onClick={handleInquiry}
              >
                Request Information
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default StudServices;
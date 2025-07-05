import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { User, Home, Heart, FileText, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import ApplicationHeader from '@/components/application/ApplicationHeader';
import FormSection from '@/components/application/FormSection';

const Application = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', phone: '', address: '', city: '',
    state: '', zipCode: '', housingType: '', ownRent: '', hasYard: '',
    hasPets: '', petDetails: '', experience: '', whyChihuahua: '',
    lifestyle: '', timeAlone: '', references: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "🚧 Application Submission Coming Soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <>
      <Helmet>
        <title>Puppy Application - SWVA Chihuahua | Apply for a Chihuahua Puppy</title>
        <meta name="description" content="Apply for one of our beautiful Chihuahua puppies. Complete our application form to start the process of finding your perfect companion." />
      </Helmet>

      <div className="pt-16">
        <ApplicationHeader />

        <section className="py-20 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <form onSubmit={handleSubmit} className="space-y-12">
              <FormSection icon={User} title="Personal Information" gradientFrom="from-pink-50" gradientTo="to-purple-50">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">First Name *</label>
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name *</label>
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent" required />
                  </div>
                </div>
              </FormSection>

              <FormSection icon={Home} title="Housing Information" gradientFrom="from-blue-50" gradientTo="to-indigo-50">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Address *</label>
                    <input type="text" name="address" value={formData.address} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" required />
                  </div>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">City *</label>
                      <input type="text" name="city" value={formData.city} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" required />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">State *</label>
                      <input type="text" name="state" value={formData.state} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" required />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Zip Code *</label>
                      <input type="text" name="zipCode" value={formData.zipCode} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" required />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Housing Type *</label>
                      <select name="housingType" value={formData.housingType} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                        <option value="">Select...</option><option value="house">House</option><option value="apartment">Apartment</option><option value="condo">Condo</option><option value="townhouse">Townhouse</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Own or Rent? *</label>
                      <select name="ownRent" value={formData.ownRent} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                        <option value="">Select...</option><option value="own">Own</option><option value="rent">Rent</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Fenced Yard? *</label>
                      <select name="hasYard" value={formData.hasYard} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" required>
                        <option value="">Select...</option><option value="yes">Yes</option><option value="no">No</option><option value="partial">Partially</option>
                      </select>
                    </div>
                  </div>
                </div>
              </FormSection>

              <FormSection icon={Heart} title="Pet Experience & Lifestyle" gradientFrom="from-green-50" gradientTo="to-emerald-50">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Do you currently have pets? *</label>
                    <select name="hasPets" value={formData.hasPets} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" required>
                      <option value="">Select...</option><option value="yes">Yes</option><option value="no">No</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">If yes, please describe your current pets</label>
                    <textarea name="petDetails" value={formData.petDetails} onChange={handleInputChange} rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="Breed, age, temperament, etc." />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Previous experience with dogs/Chihuahuas? *</label>
                    <textarea name="experience" value={formData.experience} onChange={handleInputChange} rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="Tell us about your experience with dogs, especially small breeds" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Why do you want a Chihuahua? *</label>
                    <textarea name="whyChihuahua" value={formData.whyChihuahua} onChange={handleInputChange} rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="What draws you to this breed?" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Describe your lifestyle and activity level *</label>
                    <textarea name="lifestyle" value={formData.lifestyle} onChange={handleInputChange} rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="Work schedule, family activities, exercise routine, etc." required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">How many hours per day will the puppy be alone? *</label>
                    <input type="text" name="timeAlone" value={formData.timeAlone} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent" placeholder="e.g., 4-6 hours" required />
                  </div>
                </div>
              </FormSection>

              <FormSection icon={FileText} title="References" gradientFrom="from-purple-50" gradientTo="to-pink-50">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Veterinarian Reference (if applicable)</label>
                  <textarea name="references" value={formData.references} onChange={handleInputChange} rows={3} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="Veterinarian name, clinic, and phone number" />
                </div>
              </FormSection>

              <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center">
                <Button type="submit" className="btn-gradient text-white px-12 py-4 text-lg font-semibold rounded-full">
                  <Send className="w-5 h-5 mr-2" />
                  Submit Application
                </Button>
                <p className="text-sm text-gray-600 mt-4">
                  We'll review your application and contact you within 24-48 hours.
                </p>
              </motion.div>
            </form>
          </div>
        </section>
      </div>
    </>
  );
};

export default Application;
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { Send, PawPrint, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from "@/components/ui/use-toast";

const ApplicationPage = () => {
  const { toast } = useToast();
  const location = useLocation();
  const [formData, setFormData] = useState({
    puppyName: '',
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    livingSituation: '',
    hasYard: '',
    currentPets: '',
    previousChihuahuaExperience: '',
    whyChihuahua: '',
    vetName: '',
    vetPhone: '',
    references: '',
    agreedToTerms: false,
  });

  useEffect(() => {
    if (location.state?.puppyName) {
      setFormData(prev => ({ ...prev, puppyName: location.state.puppyName }));
    }
  }, [location.state]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!formData.fullName || !formData.email || !formData.agreedToTerms) {
      toast({
        title: "Missing Information",
        description: "Please fill out all required fields and agree to the terms.",
        variant: "destructive",
      });
      return;
    }
    
    console.log("Application Submitted:", formData);
    // Store in localStorage
    try {
      const applications = JSON.parse(localStorage.getItem('puppyApplications')) || [];
      applications.push({...formData, submissionDate: new Date().toISOString()});
      localStorage.setItem('puppyApplications', JSON.stringify(applications));
      
      toast({
        title: "Application Submitted! 🎉",
        description: "Thank you for your interest! We will review your application and be in touch soon.",
        className: "bg-success text-white",
      });
      // Reset form or redirect
      setFormData({
        puppyName: '', fullName: '', email: '', phone: '', address: '', city: '', state: '', zip: '',
        livingSituation: '', hasYard: '', currentPets: '', previousChihuahuaExperience: '',
        whyChihuahua: '', vetName: '', vetPhone: '', references: '', agreedToTerms: false,
      });

    } catch (error) {
      console.error("Failed to save application to localStorage", error);
      toast({
        title: "Submission Error",
        description: "Could not save your application. Please try again.",
        variant: "destructive",
      });
    }
  };
  
  const inputFieldVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <>
      <Helmet>
        <title>Adoption Application - Southwest Virginia Chihuahua | Apply for Your Puppy</title>
        <meta name="description" content="Apply to adopt a Chihuahua puppy from Southwest Virginia Chihuahua. Fill out our online adoption application form to start the process of welcoming a new furry friend into your home." />
      </Helmet>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Page Header */}
        <section className="py-16 md:py-24 bg-gradient-to-b from-secondary/20 to-background">
          <div className="container mx-auto px-4 text-center">
             <motion.div initial={{ opacity: 0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6, delay: 0.1}}>
              <FileText size={64} className="mx-auto mb-4 text-primary" />
              <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Adoption Application</h1>
              <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
                Thank you for your interest in adopting a Chihuahua from us. Please complete this application thoroughly to help us find the best possible homes for our puppies.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Application Form */}
        <section className="content-section">
          <div className="container mx-auto px-4 max-w-3xl">
            <motion.form 
              onSubmit={handleSubmit} 
              className="space-y-8 card p-8 md:p-10"
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.05 }}}}
            >
              {formData.puppyName && (
                <motion.div variants={inputFieldVariants} className="bg-accent/10 p-4 rounded-md">
                  <p className="text-lg font-semibold text-primary">Applying for: <span className="font-bold">{formData.puppyName}</span></p>
                  <Input type="hidden" name="puppyName" value={formData.puppyName} />
                </motion.div>
              )}

              <div>
                <h2 className="text-2xl font-serif text-primary border-b border-secondary/30 pb-2 mb-6">Personal Information</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <motion.div variants={inputFieldVariants}>
                    <Label htmlFor="fullName" className="text-sm font-medium text-text-primary">Full Name *</Label>
                    <Input type="text" name="fullName" id="fullName" value={formData.fullName} onChange={handleChange} required className="mt-1 input-field" />
                  </motion.div>
                  <motion.div variants={inputFieldVariants}>
                    <Label htmlFor="email" className="text-sm font-medium text-text-primary">Email Address *</Label>
                    <Input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="mt-1 input-field" />
                  </motion.div>
                  <motion.div variants={inputFieldVariants}>
                    <Label htmlFor="phone" className="text-sm font-medium text-text-primary">Phone Number</Label>
                    <Input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} className="mt-1 input-field" />
                  </motion.div>
                </div>
                <motion.div variants={inputFieldVariants} className="mt-6">
                  <Label htmlFor="address" className="text-sm font-medium text-text-primary">Street Address</Label>
                  <Input type="text" name="address" id="address" value={formData.address} onChange={handleChange} className="mt-1 input-field" />
                </motion.div>
                <div className="grid md:grid-cols-3 gap-6 mt-6">
                  <motion.div variants={inputFieldVariants}>
                    <Label htmlFor="city" className="text-sm font-medium text-text-primary">City</Label>
                    <Input type="text" name="city" id="city" value={formData.city} onChange={handleChange} className="mt-1 input-field" />
                  </motion.div>
                  <motion.div variants={inputFieldVariants}>
                    <Label htmlFor="state" className="text-sm font-medium text-text-primary">State/Province</Label>
                    <Input type="text" name="state" id="state" value={formData.state} onChange={handleChange} className="mt-1 input-field" />
                  </motion.div>
                  <motion.div variants={inputFieldVariants}>
                    <Label htmlFor="zip" className="text-sm font-medium text-text-primary">Zip/Postal Code</Label>
                    <Input type="text" name="zip" id="zip" value={formData.zip} onChange={handleChange} className="mt-1 input-field" />
                  </motion.div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-serif text-primary border-b border-secondary/30 pb-2 mb-6">Home & Lifestyle</h2>
                 <motion.div variants={inputFieldVariants} className="space-y-2">
                    <Label htmlFor="livingSituation" className="text-sm font-medium text-text-primary">Describe your living situation (e.g., house, apartment, own, rent):</Label>
                    <Input name="livingSituation" id="livingSituation" value={formData.livingSituation} onChange={handleChange} className="mt-1 input-field" />
                  </motion.div>
                <motion.div variants={inputFieldVariants} className="mt-4 space-y-2">
                  <Label htmlFor="hasYard" className="text-sm font-medium text-text-primary">Do you have a fenced yard?</Label>
                  <select name="hasYard" id="hasYard" value={formData.hasYard} onChange={handleChange} className="mt-1 input-field">
                    <option value="">Select...</option>
                    <option value="yes_fully_fenced">Yes, fully fenced</option>
                    <option value="yes_partially_fenced">Yes, partially fenced</option>
                    <option value="no_yard">No yard</option>
                    <option value="unfenced_yard">Unfenced yard</option>
                  </select>
                </motion.div>
                <motion.div variants={inputFieldVariants} className="mt-4 space-y-2">
                  <Label htmlFor="currentPets" className="text-sm font-medium text-text-primary">Please list any current pets (species, breed, age, temperament):</Label>
                  <Textarea name="currentPets" id="currentPets" value={formData.currentPets} onChange={handleChange} rows={3} className="mt-1 textarea-field" />
                </motion.div>
              </div>
              
              <div>
                <h2 className="text-2xl font-serif text-primary border-b border-secondary/30 pb-2 mb-6">Experience & Intentions</h2>
                <motion.div variants={inputFieldVariants} className="space-y-2">
                  <Label htmlFor="previousChihuahuaExperience" className="text-sm font-medium text-text-primary">Do you have previous experience with Chihuahuas or small breed dogs? Please describe.</Label>
                  <Textarea name="previousChihuahuaExperience" id="previousChihuahuaExperience" value={formData.previousChihuahuaExperience} onChange={handleChange} rows={3} className="mt-1 textarea-field" />
                </motion.div>
                <motion.div variants={inputFieldVariants} className="mt-4 space-y-2">
                  <Label htmlFor="whyChihuahua" className="text-sm font-medium text-text-primary">Why are you interested in adopting a Chihuahua?</Label>
                  <Textarea name="whyChihuahua" id="whyChihuahua" value={formData.whyChihuahua} onChange={handleChange} rows={3} className="mt-1 textarea-field" />
                </motion.div>
              </div>

              <div>
                <h2 className="text-2xl font-serif text-primary border-b border-secondary/30 pb-2 mb-6">Veterinary Information</h2>
                <div className="grid md:grid-cols-2 gap-6">
                    <motion.div variants={inputFieldVariants}>
                        <Label htmlFor="vetName" className="text-sm font-medium text-text-primary">Current/Previous Veterinarian's Name & Clinic</Label>
                        <Input type="text" name="vetName" id="vetName" value={formData.vetName} onChange={handleChange} className="mt-1 input-field" />
                    </motion.div>
                    <motion.div variants={inputFieldVariants}>
                        <Label htmlFor="vetPhone" className="text-sm font-medium text-text-primary">Veterinarian's Phone Number</Label>
                        <Input type="tel" name="vetPhone" id="vetPhone" value={formData.vetPhone} onChange={handleChange} className="mt-1 input-field" />
                    </motion.div>
                </div>
                 <motion.div variants={inputFieldVariants} className="mt-4 space-y-2">
                  <Label htmlFor="references" className="text-sm font-medium text-text-primary">Please provide 1-2 personal references (non-family) we may contact (Name, Relationship, Phone/Email):</Label>
                  <Textarea name="references" id="references" value={formData.references} onChange={handleChange} rows={3} className="mt-1 textarea-field" />
                </motion.div>
              </div>

              <motion.div variants={inputFieldVariants} className="mt-6">
                <div className="flex items-start">
                  <input
                    id="agreedToTerms"
                    name="agreedToTerms"
                    type="checkbox"
                    checked={formData.agreedToTerms}
                    onChange={handleChange}
                    className="h-5 w-5 text-primary focus:ring-accent border-gray-300 rounded mt-1"
                  />
                  <Label htmlFor="agreedToTerms" className="ml-3 text-sm text-text-secondary">
                    I certify that all information provided in this application is true and complete to the best of my knowledge. I understand that falsifying information may result in denial of my application. I give permission for Southwest Virginia Chihuahua to contact my veterinarian and references. *
                  </Label>
                </div>
              </motion.div>

              <motion.div variants={inputFieldVariants} className="text-center mt-10">
                <Button type="submit" size="lg" className="btn-primary group w-full md:w-auto">
                  Submit Application <Send size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
              
              <motion.p variants={inputFieldVariants} className="text-xs text-text-secondary text-center mt-4">
                <PawPrint size={12} className="inline mr-1" /> We typically respond to applications within 3-5 business days. Thank you for your patience!
              </motion.p>
            </motion.form>
          </div>
        </section>
      </motion.div>
    </>
  );
};

export default ApplicationPage;
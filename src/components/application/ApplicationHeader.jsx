import React from 'react';
import { motion } from 'framer-motion';

const ApplicationHeader = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-pink-50 to-purple-50 hero-pattern">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h1 className="font-display text-5xl lg:text-6xl font-bold leading-tight">
            <span className="gradient-text">Puppy</span>
            <br />
            <span className="text-gray-800">Application</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're excited that you're interested in one of our Chihuahua puppies! 
            Please complete this application to help us find the perfect match for your family.
          </p>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Application Process</h3>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="w-8 h-8 bg-pink-500 text-white rounded-full flex items-center justify-center mx-auto mb-2 text-xs font-bold">1</div>
                <span className="text-gray-600">Submit Application</span>
              </div>
              <div className="text-center">
                <div className="w-8 h-8 bg-pink-500 text-white rounded-full flex items-center justify-center mx-auto mb-2 text-xs font-bold">2</div>
                <span className="text-gray-600">Phone Interview</span>
              </div>
              <div className="text-center">
                <div className="w-8 h-8 bg-pink-500 text-white rounded-full flex items-center justify-center mx-auto mb-2 text-xs font-bold">3</div>
                <span className="text-gray-600">Meet Your Puppy</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ApplicationHeader;
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Star } from 'lucide-react';

const QualityInfo = () => {
  return (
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
            Understanding <span className="gradient-text">Puppy Quality</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer both pet quality and show quality puppies to meet different family needs and goals.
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
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Pet Quality</h3>
              <p className="text-blue-600 font-semibold">$1,100 - $1,300</p>
            </div>
            <div className="space-y-3 text-gray-600">
              <p>Perfect for families looking for a loving companion. These puppies:</p>
              <ul className="space-y-2 text-sm">
                <li>• Have excellent temperaments and health</li>
                <li>• May have minor cosmetic variations from breed standard</li>
                <li>• Come with limited AKC registration</li>
                <li>• Are spayed/neutered before going home</li>
                <li>• Include full health guarantee and support</li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-lg border-2 border-yellow-200"
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800">Show Quality</h3>
              <p className="text-orange-600 font-semibold">$1,400 - $1,800</p>
            </div>
            <div className="space-y-3 text-gray-600">
              <p>For serious breeders and show enthusiasts. These puppies:</p>
              <ul className="space-y-2 text-sm">
                <li>• Meet or exceed breed standard requirements</li>
                <li>• Have exceptional conformation and movement</li>
                <li>• Come with full AKC registration rights</li>
                <li>• Have show and breeding potential</li>
                <li>• Include comprehensive health testing</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default QualityInfo;
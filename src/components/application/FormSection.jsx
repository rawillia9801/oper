import React from 'react';
import { motion } from 'framer-motion';

const FormSection = ({ icon, title, children, gradientFrom, gradientTo }) => {
  const IconComponent = icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={`bg-gradient-to-br ${gradientFrom} ${gradientTo} rounded-2xl p-8`}
    >
      <div className="flex items-center space-x-3 mb-6">
        <div className={`w-10 h-10 bg-gradient-to-br ${gradientFrom.replace('from-','from-bg-')} ${gradientTo.replace('to-','to-bg-')} rounded-full flex items-center justify-center`}>
          <IconComponent className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
      </div>
      {children}
    </motion.div>
  );
};

export default FormSection;
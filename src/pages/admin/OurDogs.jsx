import React from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const OurDogs = () => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="p-6"
      >
        <section>
          <div className="text-center py-10 card">
            <Heart size={48} className="mx-auto mb-4 text-secondary" />
            <h3 className="text-xl font-serif text-primary mb-2">
              Our Dogs Information Coming Soon
            </h3>
            <p className="text-text-secondary">
              We are currently updating this page with details about our amazing dogs. Please check back soon!
            </p>
          </div>
        </section>
      </motion.div>
    </>
  );
};

export default OurDogs;

import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';

const TermsOfServicePage = () => {
  return (
    <>
      <Helmet>
        <title>Terms of Service - SWVA Chihuahua</title>
        <meta name="description" content="Read the terms of service for SWVA Chihuahua." />
      </Helmet>
      <motion.div
        className="container py-16 md:py-24"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <FileText size={64} className="mx-auto mb-4 text-primary" />
            <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Terms of Service</h1>
            <p className="text-lg text-text-secondary">Last updated: June 20, 2025</p>
          </div>
        
          <div className="prose lg:prose-xl max-w-none text-text-secondary space-y-4">
              <h2 className="text-2xl font-serif text-primary pt-6">1. Terms</h2>
              <p>By accessing this website, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site. The materials contained in this website are protected by applicable copyright and trademark law.</p>

              <h2 className="text-2xl font-serif text-primary pt-6">2. Use License</h2>
              <p>Permission is granted to temporarily download one copy of the materials (information or software) on SWVA Chihuahua's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:</p>
              <ul className="list-disc list-inside">
                  <li>modify or copy the materials;</li>
                  <li>use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
                  <li>attempt to decompile or reverse engineer any software contained on SWVA Chihuahua's website;</li>
                  <li>remove any copyright or other proprietary notations from the materials; or</li>
                  <li>transfer the materials to another person or "mirror" the materials on any other server.</li>
              </ul>
              <p>This license shall automatically terminate if you violate any of these restrictions and may be terminated by SWVA Chihuahua at any time. Upon terminating your viewing of these materials or upon the termination of this license, you must destroy any downloaded materials in your possession whether in electronic or printed format.</p>
              
              <h2 className="text-2xl font-serif text-primary pt-6">3. Disclaimer</h2>
              <p>The materials on SWVA Chihuahua's website are provided on an 'as is' basis. SWVA Chihuahua makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
              
              <h2 className="text-2xl font-serif text-primary pt-6">4. Limitations</h2>
              <p>In no event shall SWVA Chihuahua or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on SWVA Chihuahua's website, even if SWVA Chihuahua or a SWVA Chihuahua authorized representative has been notified orally or in writing of the possibility of such damage.</p>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default TermsOfServicePage;
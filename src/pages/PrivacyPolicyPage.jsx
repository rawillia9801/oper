import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';

const PrivacyPolicyPage = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy - SWVA Chihuahua</title>
        <meta name="description" content="Read the privacy policy for SWVA Chihuahua." />
      </Helmet>
      <motion.div
        className="container py-16 md:py-24"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <Shield size={64} className="mx-auto mb-4 text-primary" />
            <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Privacy Policy</h1>
            <p className="text-lg text-text-secondary">Last updated: June 20, 2025</p>
          </div>
        
          <div className="prose lg:prose-xl max-w-none text-text-secondary space-y-4">
              <p>At SWVA Chihuahua, accessible from our website, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by SWVA Chihuahua and how we use it.</p>
              <p>If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us.</p>
              <p>This Privacy Policy applies only to our online activities and is valid for visitors to our website with regards to the information that they shared and/or collect in SWVA Chihuahua. This policy is not applicable to any information collected offline or via channels other than this website.</p>
              
              <h2 className="text-2xl font-serif text-primary pt-6">Consent</h2>
              <p>By using our website, you hereby consent to our Privacy Policy and agree to its terms.</p>
              
              <h2 className="text-2xl font-serif text-primary pt-6">Information we collect</h2>
              <p>The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information.</p>
              <p>If you contact us directly, we may receive additional information about you such as your name, email address, phone number, the contents of the message and/or attachments you may send us, and any other information you may choose to provide.</p>
              <p>When you fill out an application, we may ask for your contact information, including items such as name, address, email address, and telephone number.</p>

              <h2 className="text-2xl font-serif text-primary pt-6">How we use your information</h2>
              <p>We use the information we collect in various ways, including to:</p>
              <ul className="list-disc list-inside">
                  <li>Provide, operate, and maintain our website</li>
                  <li>Improve, personalize, and expand our website</li>
                  <li>Understand and analyze how you use our website</li>
                  <li>Develop new products, services, features, and functionality</li>
                  <li>Communicate with you, either directly or through one of our partners, including for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes</li>
                  <li>Process your applications and transactions</li>
                  <li>Find and prevent fraud</li>
              </ul>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default PrivacyPolicyPage;
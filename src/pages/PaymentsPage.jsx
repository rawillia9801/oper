import React from 'react';
    import { Helmet } from 'react-helmet';
    import { motion } from 'framer-motion';
    import { CreditCard, ShieldCheck, DollarSign, Info } from 'lucide-react';
    import { Button } from '@/components/ui/button';

    const PaymentsPage = () => {
      return (
        <>
          <Helmet>
            <title>Payments - Southwest Virginia Chihuahua | Secure Puppy Deposits & Payments</title>
            <meta name="description" content="Make secure payments for your Chihuahua puppy deposit or final balance at Southwest Virginia Chihuahua. We offer various convenient payment options." />
          </Helmet>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Page Header */}
            <section className="py-16 md:py-24 bg-gradient-to-b from-accent/20 to-background">
              <div className="container mx-auto px-4 text-center">
                <motion.div initial={{ opacity: 0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6, delay: 0.1}}>
                  <CreditCard size={64} className="mx-auto mb-4 text-primary" />
                  <h1 className="text-4xl md:text-5xl font-serif text-primary mb-4">Make a Payment</h1>
                  <p className="text-lg md:text-xl max-w-3xl mx-auto" style={{ color: '#000000' }}>
                    Securely submit your puppy deposit or final payment. We appreciate your trust in Southwest Virginia Chihuahua.
                  </p>
                </motion.div>
              </div>
            </section>

            {/* Payment Options Section */}
            <section className="content-section">
              <div className="container mx-auto px-4 max-w-6xl">
                <div className="section-title">
                  <h2 className="text-3xl md:text-4xl font-serif">Online Payment Portal</h2>
                  <p className="mt-4 text-lg" style={{ color: '#000000' }}>
                    We offer secure online payments through multiple platforms. Please choose the appropriate option below.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <motion.div 
                    className="card p-6 text-center flex flex-col"
                    initial={{ opacity:0, scale:0.9 }} whileInView={{ opacity:1, scale:1 }} viewport={{once:true}} transition={{duration:0.5, delay:0.1}}
                  >
                    <DollarSign size={48} className="mx-auto mb-4 text-primary" />
                    <h3 className="text-xl font-serif text-primary mb-2">Pay Puppy Deposit</h3>
                    <p className="mb-4 text-sm flex-grow" style={{ color: '#000000' }}>
                      Click here to securely pay the non-refundable deposit to reserve your puppy via Zoho.
                    </p>
                    <Button asChild className="btn-primary w-full mt-auto">
                      <a href="https://zohosecurepay.com/checkout/9k9kpey-uuqev98y3m0pdd/Puppy-Deposits" target="_blank" rel="noopener noreferrer">
                        Pay Deposit Now
                      </a>
                    </Button>
                  </motion.div>

                  <motion.div 
                    className="card p-6 text-center flex flex-col"
                    initial={{ opacity:0, scale:0.9 }} whileInView={{ opacity:1, scale:1 }} viewport={{once:true}} transition={{duration:0.5, delay:0.2}}
                  >
                    <CreditCard size={48} className="mx-auto mb-4 text-primary" />
                    <h3 className="text-xl font-serif text-primary mb-2">Puppy Payments</h3>
                    <p className="mb-4 text-sm flex-grow" style={{ color: '#000000' }}>
                      Use this portal to make payments towards your puppy's final balance via Zoho.
                    </p>
                    <Button asChild className="btn-primary w-full mt-auto">
                       <a href="https://zohosecurepay.com/checkout/6y6yum0-ffv934sm2r7pxl/Puppy-Payments" target="_blank" rel="noopener noreferrer">
                        Make a Payment
                      </a>
                    </Button>
                  </motion.div>

                  <motion.div 
                    className="card p-6 text-center flex flex-col"
                    initial={{ opacity:0, scale:0.9 }} whileInView={{ opacity:1, scale:1 }} viewport={{once:true}} transition={{duration:0.5, delay:0.3}}
                  >
                    <img src="https://storage.googleapis.com/hostinger-horizons-assets-prod/7dd13a51-fa61-400a-bd4a-8701ab3a229f/8e7a334affab55274dc1c3818791bedc.png" alt="Good Dog Logo" className="h-12 mx-auto mb-4" />
                    <h3 className="text-xl font-serif text-primary mb-2">Pay via Good Dog</h3>
                    <p className="mb-4 text-sm flex-grow" style={{ color: '#000000' }}>
                      For clients who have applied through Good Dog, please use this link for secure payments.
                    </p>
                    <Button asChild className="btn-primary w-full mt-auto">
                      <a href="https://pay.gooddog.com/southwest-virginia-chihuahua-virginia" target="_blank" rel="noopener noreferrer">
                        Go to Good Dog Payments
                      </a>
                    </Button>
                  </motion.div>
                </div>
                
                <motion.div 
                  className="mt-12 bg-secondary/10 p-6 rounded-lg flex items-start gap-4"
                  initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{once:true}} transition={{duration:0.5, delay:0.3}}
                >
                  <Info size={28} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-primary text-lg">Important Payment Information</h4>
                    <ul className="list-disc list-inside text-sm mt-2 space-y-1" style={{ color: '#000000' }}>
                      <li>A non-refundable deposit is required to reserve a puppy.</li>
                      <li>The final balance is due before or at the time of puppy pick-up.</li>
                      <li>All online payments are processed securely. We do not store your credit card information.</li>
                      <li>Please ensure you have an approved application before submitting a deposit.</li>
                    </ul>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Security & Trust Section */}
            <section className="content-section content-section-alt">
              <div className="container mx-auto px-4 text-center">
                <motion.div initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{once:true}} transition={{duration:0.6, delay:0.2}}>
                  <ShieldCheck size={48} className="mx-auto mb-4 text-primary" />
                  <h2 className="text-2xl md:text-3xl font-serif text-primary mb-3">Your Security is Our Priority</h2>
                  <p className="max-w-xl mx-auto" style={{ color: '#000000' }}>
                    We use industry-standard security measures to protect your payment information. If you have any questions or concerns, please don't hesitate to contact us.
                  </p>
                </motion.div>
              </div>
            </section>
          </motion.div>
        </>
      );
    };

    export default PaymentsPage;
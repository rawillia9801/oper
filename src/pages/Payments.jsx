import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { CreditCard, Shield, Clock, CheckCircle, DollarSign, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const Payments = () => {
  const { toast } = useToast();

  const handlePaymentClick = () => {
    toast({
      title: "🚧 Payment Processing Coming Soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <>
      <Helmet>
        <title>Payments - SWVA Chihuahua | Secure Payment Options for Your Puppy</title>
        <meta name="description" content="Secure payment options for your Chihuahua puppy. We offer flexible payment plans and secure processing for your peace of mind." />
      </Helmet>

      <div className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-pink-50 to-purple-50 hero-pattern">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h1 className="font-display text-5xl lg:text-6xl font-bold leading-tight">
                <span className="gradient-text">Secure</span>
                <br />
                <span className="text-gray-800">Payments</span>
              </h1>
              
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                We offer secure and flexible payment options to make bringing your new puppy home 
                as easy as possible. Your security and peace of mind are our top priorities.
              </p>

              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <div className="bg-white/80 px-4 py-2 rounded-full flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-green-600" />
                  <span className="font-semibold">SSL Encrypted</span>
                </div>
                <div className="bg-white/80 px-4 py-2 rounded-full flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <span className="font-semibold">Secure Processing</span>
                </div>
                <div className="bg-white/80 px-4 py-2 rounded-full flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-green-600" />
                  <span className="font-semibold">Instant Confirmation</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Payment Options */}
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
                Payment <span className="gradient-text">Options</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Choose the payment method that works best for you and your family.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Deposit Payment */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8 card-hover cursor-pointer"
                onClick={handlePaymentClick}
              >
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto">
                    <DollarSign className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">Deposit Payment</h3>
                  <div className="text-3xl font-bold gradient-text">$300</div>
                  <p className="text-gray-600">
                    Secure your puppy with a deposit. The remaining balance is due at pickup.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>✓ Reserves your chosen puppy</li>
                    <li>✓ Non-refundable but transferable</li>
                    <li>✓ Applied to final purchase price</li>
                  </ul>
                  <Button className="btn-gradient text-white w-full">
                    Pay Deposit
                  </Button>
                </div>
              </motion.div>

              {/* Full Payment */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 card-hover cursor-pointer border-2 border-blue-200"
                onClick={handlePaymentClick}
              >
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
                    <CreditCard className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">Full Payment</h3>
                  <div className="text-lg text-blue-600 font-semibold">Save $50!</div>
                  <p className="text-gray-600">
                    Pay in full and receive a $50 discount on your puppy purchase.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>✓ $50 discount applied</li>
                    <li>✓ Immediate puppy reservation</li>
                    <li>✓ Priority pickup scheduling</li>
                  </ul>
                  <Button className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white w-full hover:from-blue-600 hover:to-indigo-700">
                    Pay in Full
                  </Button>
                </div>
              </motion.div>

              {/* Payment Plan */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 card-hover cursor-pointer"
                onClick={handlePaymentClick}
              >
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">Payment Plan</h3>
                  <div className="text-lg text-green-600 font-semibold">Flexible Options</div>
                  <p className="text-gray-600">
                    Spread payments over time with our flexible payment plan options.
                  </p>
                  <ul className="text-sm text-gray-600 space-y-2">
                    <li>✓ $300 deposit to start</li>
                    <li>✓ Monthly payment options</li>
                    <li>✓ No interest charges</li>
                  </ul>
                  <Button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white w-full hover:from-green-600 hover:to-emerald-700">
                    Setup Plan
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Pricing Information */}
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
                Pricing <span className="gradient-text">Information</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Transparent pricing with no hidden fees. What you see is what you pay.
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
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Standard Pricing</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600">Pet Quality Puppies</span>
                    <span className="font-bold text-lg">$1,100 - $1,300</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600">Show Quality Puppies</span>
                    <span className="font-bold text-lg">$1,400 - $1,800</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-200">
                    <span className="text-gray-600">Breeding Rights</span>
                    <span className="font-bold text-lg">+$500</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-gray-600">Required Deposit</span>
                    <span className="font-bold text-lg text-pink-600">$300</span>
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
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600">Health certificate from vet</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600">Up-to-date vaccinations</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600">Deworming treatments</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600">Microchip identification</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600">1-year health guarantee</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600">Puppy starter kit</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    <span className="text-gray-600">Lifetime breeder support</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Payment Security */}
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
                Your <span className="gradient-text">Security</span> Matters
              </h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">SSL Encryption</h3>
                  <p className="text-gray-600">All payments are processed with bank-level SSL encryption for maximum security.</p>
                </div>

                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto">
                    <CreditCard className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">Secure Processing</h3>
                  <p className="text-gray-600">We use industry-leading payment processors to ensure your information is safe.</p>
                </div>

                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto">
                    <FileText className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">Receipt & Records</h3>
                  <p className="text-gray-600">Instant receipts and detailed payment records for your peace of mind.</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Payment Policy</h3>
                <div className="text-left space-y-3 text-gray-600">
                  <p>• Deposits are non-refundable but transferable to another available puppy</p>
                  <p>• Full payment is due at the time of puppy pickup</p>
                  <p>• We accept cash, credit cards, and certified checks</p>
                  <p>• Payment plans must be completed before puppy pickup</p>
                  <p>• All sales are final once the puppy leaves our facility</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Payments;
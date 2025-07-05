import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, Truck, Map } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

const DeliveryCalculator = ({ surcharges, calculationType = "puppy" }) => {
  const [oneWayMileage, setOneWayMileage] = useState('');
  const [totalFee, setTotalFee] = useState(null);
  const [error, setError] = useState('');

  const calculateFee = () => {
    const milesInput = parseInt(oneWayMileage, 10);

    if (isNaN(milesInput) || milesInput < 0) {
      setError('Please enter a valid number for one-way mileage.');
      setTotalFee(null);
      return;
    }
    
    setError('');

    if (calculationType === 'stud') {
      const mileageCharge = (milesInput * 2) * 0.70;
      let surcharge = 0;
      let lodgingFee = 0;
      
      if (milesInput >= 0 && milesInput <= 99) {
        surcharge = 0;
        lodgingFee = 0;
      } else if (milesInput >= 100 && milesInput <= 199) {
        surcharge = 25;
        lodgingFee = 0;
      } else if (milesInput >= 200 && milesInput <= 299) {
        surcharge = 50;
        lodgingFee = 75;
      } else if (milesInput >= 300 && milesInput <= 399) {
        surcharge = 75;
        lodgingFee = 75;
      } else if (milesInput >= 400 && milesInput <= 499) {
        surcharge = 100;
        lodgingFee = 100;
      } else if (milesInput >= 500 && milesInput <= 599) {
        surcharge = 125;
        lodgingFee = 100;
      } else if (milesInput >= 600 && milesInput <= 699) {
        surcharge = 150;
        lodgingFee = 125;
      } else if (milesInput >= 700 && milesInput <= 799) {
        surcharge = 175;
        lodgingFee = 125;
      } else if (milesInput >= 800 && milesInput <= 899) {
        surcharge = 200;
        lodgingFee = 150;
      } else if (milesInput >= 900 && milesInput <= 999) {
        surcharge = 225;
        lodgingFee = 150;
      } else {
        setError('Sorry, we currently do not deliver for one-way trips beyond 999 miles for stud services.');
        setTotalFee(null);
        return;
      }

      const total = mileageCharge + surcharge + lodgingFee;
      const feeDetails = `Based on a one-way trip of ${milesInput} miles. Fee includes: Mileage Charge ($${mileageCharge.toFixed(2)}) + Surcharge ($${surcharge.toFixed(2)}) + Lodging ($${lodgingFee.toFixed(2)}).`;

      setTotalFee({
        amount: total.toFixed(2),
        details: feeDetails
      });

    } else {
      // Original Puppy Delivery Logic
      const roundTripMiles = milesInput * 2;
      let fee = 0;
      let surcharge = 0;
      let rate = 0;
      let feeDetails = '';

      if (roundTripMiles >= 0 && roundTripMiles <= 125) {
        fee = 0;
        surcharge = 0;
        rate = 0;
        feeDetails = 'Delivery is complimentary for round-trips up to 125 miles!';
      } else if (roundTripMiles >= 126 && roundTripMiles <= 250) {
        surcharge = surcharges.tier1;
        rate = 0.95;
        fee = roundTripMiles * rate + surcharge;
        feeDetails = `You inputted ${milesInput} miles. The cost for a round-trip of ${roundTripMiles} miles is based on a rate of ${rate.toFixed(2)}/mile with a ${surcharge.toFixed(2)} surcharge. The surcharge is to cover additional costs incurred.`;
      } else if (roundTripMiles >= 251 && roundTripMiles <= 349) {
        surcharge = surcharges.tier2;
        rate = 1.35;
        fee = roundTripMiles * rate + surcharge;
        feeDetails = `You inputted ${milesInput} miles. The cost for a round-trip of ${roundTripMiles} miles is based on a rate of ${rate.toFixed(2)}/mile with a ${surcharge.toFixed(2)} surcharge. The surcharge is to cover additional costs incurred.`;
      } else if (roundTripMiles >= 350 && roundTripMiles <= 450) {
        surcharge = surcharges.tier3;
        rate = 1.50;
        fee = roundTripMiles * rate + surcharge;
        feeDetails = `You inputted ${milesInput} miles. The cost for a round-trip of ${roundTripMiles} miles is based on a rate of ${rate.toFixed(2)}/mile with a ${surcharge.toFixed(2)} surcharge. The surcharge is to cover additional costs incurred.`;
      } else {
        setError('Sorry, we currently do not deliver for round-trips beyond 450 miles.');
        setTotalFee(null);
        return;
      }

      setTotalFee({
        amount: fee.toFixed(2),
        details: feeDetails
      });
    }
  };
  
  const handleInputChange = (e) => {
    setOneWayMileage(e.target.value);
    setTotalFee(null);
    setError('');
  };

  const handleCalculateClick = () => {
    calculateFee();
  };

  return (
    <div className="bg-accent/10 p-6 my-4 rounded-lg border border-accent/30 shadow-inner">
      <div className="flex items-center mb-4">
        <Truck className="h-6 w-6 mr-3 text-primary" />
        <h4 className="text-xl font-serif text-primary">Travel Fee Estimator</h4>
      </div>
      <p className="text-sm text-text-secondary mb-4">
        Use a service like Google Maps to find the <strong>ONE-WAY mileage</strong> from our zip code <strong>24354</strong> to yours, then enter the miles below. We'll calculate the fee.
      </p>
      <a 
        href="https://www.google.com/maps" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="text-sm text-accent hover:text-primary inline-flex items-center mb-4 font-semibold"
      >
        <Map size={16} className="mr-2" />
        Open Google Maps
      </a>
      <div className="flex flex-col sm:flex-row sm:items-end sm:space-x-4 space-y-4 sm:space-y-0">
        <div className="flex-grow">
          <Label htmlFor="mileage" className="font-medium text-text-primary">One-Way Mileage</Label>
          <Input
            type="number"
            id="mileage"
            value={oneWayMileage}
            onChange={handleInputChange}
            placeholder="e.g., 100"
            className="mt-1 bg-white"
          />
        </div>
        <Button onClick={handleCalculateClick} className="btn-primary w-full sm:w-auto">
          <Calculator className="h-4 w-4 mr-2" />
          Calculate Fee
        </Button>
      </div>

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 text-sm font-medium text-destructive"
          >
            {error}
          </motion.p>
        )}
        {totalFee && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 p-4 bg-primary/10 rounded-md border border-primary/20"
          >
            <p className="font-semibold text-primary text-lg">Estimated Total Travel Fee: ${totalFee.amount}</p>
            <p className="text-sm text-text-secondary mt-1">{totalFee.details}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DeliveryCalculator;
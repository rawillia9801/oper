import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Calendar, Weight, Palette, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PuppyCard = ({ puppy, index, onInquire }) => {
  return (
    <motion.div
      key={puppy.id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`bg-white rounded-2xl shadow-lg overflow-hidden card-hover ${!puppy.available ? 'opacity-75' : ''}`}
    >
      <div className="relative">
        <img  
          alt={`${puppy.name} - ${puppy.color} Chihuahua puppy`}
          className="w-full h-48 object-cover"
          src="https://images.unsplash.com/photo-1587800745068-3bb1c3200551" />
        
        <div className="absolute top-3 right-3">
          {puppy.available ? (
            <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
              Available
            </span>
          ) : (
            <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
              Reserved
            </span>
          )}
        </div>

        <div className="absolute top-3 left-3">
          {puppy.quality === 'show' && (
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center">
              <Star className="w-3 h-3 mr-1" />
              Show Quality
            </span>
          )}
        </div>

        <div className="absolute bottom-3 left-3">
          <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
            <span className="text-lg font-bold gradient-text">{puppy.price}</span>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-800">{puppy.name}</h3>
          <Heart className="w-5 h-5 text-pink-500" />
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center space-x-1">
            <Calendar className="w-3 h-3 text-pink-500" />
            <span className="text-gray-600">{puppy.age}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Weight className="w-3 h-3 text-pink-500" />
            <span className="text-gray-600">{puppy.weight}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Palette className="w-3 h-3 text-pink-500" />
            <span className="text-gray-600 text-xs">{puppy.color}</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="text-gray-600 font-semibold text-xs">{puppy.gender}</span>
          </div>
        </div>

        <p className="text-gray-600 text-xs leading-relaxed line-clamp-2">
          {puppy.description}
        </p>

        <Button 
          className={`w-full text-sm ${
            puppy.available 
              ? 'btn-gradient text-white' 
              : 'bg-gray-400 text-white cursor-not-allowed'
          }`}
          onClick={() => puppy.available && onInquire(puppy.name)}
          disabled={!puppy.available}
        >
          {puppy.available ? 'Inquire Now' : 'Reserved'}
        </Button>
      </div>
    </motion.div>
  );
};

export default PuppyCard;
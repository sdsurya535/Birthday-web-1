
import React from 'react';
import { motion } from 'framer-motion';
import { MEMORIES } from '../constants';
import { WashiTape } from './WashiTape';

export const Timeline: React.FC = () => {
  return (
    <div className="relative py-10">
      <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-200 border-dashed border-l-2 border-gray-300" />
      
      <div className="space-y-24">
        {MEMORIES.map((memory, index) => (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className={`relative flex items-center justify-between w-full ${
              index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
            }`}
          >
            {/* Memory Card */}
            <div className={`w-[45%] p-4 bg-white shadow-md border border-gray-100 rounded-sm relative group`}>
              <WashiTape 
                colorIndex={index} 
                className={`absolute -top-3 ${index % 2 === 0 ? '-right-4' : '-left-4'} rotate-${index % 2 === 0 ? '12' : '-12'}`} 
              />
              {memory.image && (
                <img 
                  src={memory.image} 
                  alt={memory.title} 
                  className="w-full h-40 object-cover mb-4 rounded-sm grayscale hover:grayscale-0 transition-all duration-500" 
                />
              )}
              <h3 className="journal-font text-2xl font-bold text-gray-800">{memory.year}: {memory.title}</h3>
              <p className="handwritten text-xl text-gray-600 mt-2">{memory.description}</p>
            </div>

            {/* Central Dot */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-pink-300 border-4 border-white shadow-sm z-10" />
            
            {/* Empty space on the other side */}
            <div className="w-[45%]" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

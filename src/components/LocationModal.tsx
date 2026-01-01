import React from 'react';
import { motion } from 'framer-motion';
import { School, Building2 } from 'lucide-react';

interface LocationModalProps {
  onSelect: (location: 'school' | 'outside') => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({ onSelect }) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center mx-4"
      >
        <h2 className="text-2xl font-bold mb-8 text-gray-800">今天在哪吃？</h2>
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => onSelect('school')}
            className="flex flex-col items-center p-6 rounded-xl hover:bg-green-50 transition-colors border-2 border-transparent hover:border-green-200 group w-32"
          >
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <School className="w-8 h-8 text-green-600" />
            </div>
            <span className="font-medium text-gray-700 text-lg">校内</span>
          </button>

          <button
            onClick={() => onSelect('outside')}
            className="flex flex-col items-center p-6 rounded-xl hover:bg-orange-50 transition-colors border-2 border-transparent hover:border-orange-200 group w-32"
          >
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Building2 className="w-8 h-8 text-orange-600" />
            </div>
            <span className="font-medium text-gray-700 text-lg">校外</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

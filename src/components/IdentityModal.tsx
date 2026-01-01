import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crown, User } from 'lucide-react';

interface IdentityModalProps {
  onSelect: (identity: 'lx' | 'zrl') => void;
}

export const IdentityModal: React.FC<IdentityModalProps> = ({ onSelect }) => {
  const [showGreeting, setShowGreeting] = useState(false);

  const handleSelect = (identity: 'lx' | 'zrl') => {
    if (identity === 'zrl') {
      setShowGreeting(true);
      setTimeout(() => {
        onSelect('zrl');
      }, 2000);
    } else {
      onSelect('lx');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
      <AnimatePresence mode="wait">
        {!showGreeting ? (
          <motion.div
            key="selection"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center mx-4"
          >
            <h2 className="text-2xl font-bold mb-8 text-gray-800">请确认您的身份</h2>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => handleSelect('lx')}
                className="flex flex-col items-center p-4 rounded-xl hover:bg-blue-50 transition-colors border-2 border-transparent hover:border-blue-200 group"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <User className="w-8 h-8 text-blue-500" />
                </div>
                <span className="font-medium text-gray-700">我是 lx</span>
              </button>

              <button
                onClick={() => handleSelect('zrl')}
                className="flex flex-col items-center p-4 rounded-xl hover:bg-pink-50 transition-colors border-2 border-transparent hover:border-pink-200 group"
              >
                <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <Crown className="w-8 h-8 text-pink-500" />
                </div>
                <span className="font-medium text-gray-700">我是 zrl</span>
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="greeting"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.5, opacity: 0 }}
            className="bg-white/90 p-8 rounded-2xl shadow-xl text-center"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="inline-block mb-4"
            >
              <Crown className="w-16 h-16 text-yellow-500 mx-auto" />
            </motion.div>
            <h2 className="text-3xl font-bold text-pink-500 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              公主要开饭啦！
            </h2>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

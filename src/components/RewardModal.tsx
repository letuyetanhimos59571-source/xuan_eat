import React from 'react';
import { motion } from 'framer-motion';
import { Utensils, Gift } from 'lucide-react';

interface RewardModalProps {
  food: string;
  reward?: string;
  onClose: () => void;
}

export const RewardModal: React.FC<RewardModalProps> = ({ food, reward, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-8 rounded-3xl shadow-2xl max-w-sm w-full text-center mx-4 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-400 to-pink-500"></div>
        
        <h2 className="text-2xl font-bold mb-2 text-gray-800">今天就吃...</h2>
        <div className="my-6">
          <div className="inline-block p-4 rounded-full bg-orange-100 mb-4">
            <Utensils className="w-12 h-12 text-orange-500" />
          </div>
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-600">
            {food}
          </h1>
        </div>

        {reward && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-pink-50 p-4 rounded-xl border border-pink-200 mb-6"
          >
            <div className="flex items-center justify-center gap-2 mb-1">
              <Gift className="w-5 h-5 text-pink-500" />
              <span className="font-bold text-pink-600">额外福利！</span>
            </div>
            <p className="text-gray-700 font-medium">{reward}</p>
          </motion.div>
        )}

        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-gray-900 text-white font-bold hover:bg-gray-800 transition-colors"
        >
          太棒了！
        </button>
      </motion.div>
    </div>
  );
};

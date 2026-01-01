import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface SpinWheelProps {
  items: string[];
  onFinish: (selectedItem: string) => void;
}

const COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', 
  '#98D8C8', '#F7DC6F', '#BB8FCE', '#F1948A',
  '#82E0AA', '#85C1E9', '#F0B27A', '#D7BDE2',
  '#A9DFBF', '#F9E79F', '#AED6F1', '#E6B0AA'
];

export const SpinWheel: React.FC<SpinWheelProps> = ({ items, onFinish }) => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const wheelRef = useRef<HTMLDivElement>(null);

  const handleSpin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    const newRotation = rotation + 1800 + Math.random() * 360; // At least 5 spins
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      const actualRotation = newRotation % 360;
      const segmentAngle = 360 / items.length;
      // Calculate which item is at the top (pointer is usually at top, 0 degrees or 270 degrees?)
      // Assuming 0 degrees is at the right (CSS default), and we rotate clockwise.
      // If pointer is at the top (270 deg), we need to adjust.
      // Let's assume pointer is at the top.
      // The wheel rotates clockwise. The item at the top is the one that "passes" the pointer.
      // Actually, it's easier to think about it as:
      // index = Math.floor((360 - (actualRotation % 360)) / segmentAngle) % items.length
      // Let's refine this.
      
      // Let's assume the wheel starts with item[0] at 0 degrees (right).
      // We want the top (270 deg / -90 deg) to be the winner.
      // Or we can just rotate the wheel container so item[0] is at the top initially.
      
      const normalizedRotation = (360 - (actualRotation % 360)) % 360;
      const index = Math.floor(normalizedRotation / segmentAngle);
      onFinish(items[index]);
    }, 5000); // 5 seconds spin
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative w-80 h-80 sm:w-96 sm:h-96">
        {/* Pointer */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20 w-8 h-8">
            <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[20px] border-t-red-600 filter drop-shadow-md"></div>
        </div>

        {/* Wheel */}
        <div
          className="w-full h-full rounded-full overflow-hidden shadow-2xl border-4 border-white relative transition-transform cubic-bezier(0.25, 0.1, 0.25, 1)"
          style={{
            transform: `rotate(${rotation}deg)`,
            transitionDuration: isSpinning ? '5s' : '0s',
            transitionTimingFunction: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
            background: `conic-gradient(
              ${items.map((_, i) => `${COLORS[i % COLORS.length]} ${i * (100 / items.length)}% ${(i + 1) * (100 / items.length)}%`).join(', ')}
            )`
          }}
        >
          {/* Text Overlay */}
          {items.map((item, index) => {
            const angle = 360 / items.length;
            const midAngle = index * angle + angle / 2;
            
            return (
              <div
                key={index}
                className="absolute top-0 left-1/2 h-1/2 w-8 -ml-4 flex flex-col items-center pt-8 origin-bottom"
                style={{
                  transform: `rotate(${midAngle}deg)`,
                }}
              >
                <span className="text-white font-bold text-xs sm:text-sm drop-shadow-md text-center break-words leading-tight w-full" style={{ writingMode: 'vertical-rl', textOrientation: 'upright' }}>
                  {item}
                </span>
              </div>
            );
          })}
        </div>

        {/* Center Cap */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full shadow-inner flex items-center justify-center z-10 border-4 border-gray-100">
             <div className="text-gray-400 font-bold">EAT</div>
        </div>
      </div>

      <button
        onClick={handleSpin}
        disabled={isSpinning}
        className={`mt-12 px-12 py-4 rounded-full text-2xl font-bold text-white shadow-lg transform transition-all
            ${isSpinning 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-gradient-to-r from-orange-500 to-red-500 hover:scale-105 hover:shadow-xl active:scale-95'
            }`}
      >
        {isSpinning ? '转动中...' : '开始！'}
      </button>
    </div>
  );
};

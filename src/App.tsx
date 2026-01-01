import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { IdentityModal } from './components/IdentityModal';
import { LocationModal } from './components/LocationModal';
import { SpinWheel } from './components/SpinWheel';
import { RewardModal } from './components/RewardModal';
import { schoolFood, outsideFood } from './data/foodList';

type Step = 'identity' | 'location' | 'wheel' | 'result';
type Identity = 'lx' | 'zrl' | null;
type Location = 'school' | 'outside' | null;

function App() {
  const [step, setStep] = useState<Step>('identity');
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [identity, setIdentity] = useState<Identity>(null);
  const [location, setLocation] = useState<Location>(null);
  const [result, setResult] = useState<{ food: string; reward?: string } | null>(null);

  const handleIdentitySelect = (selectedIdentity: 'lx' | 'zrl') => {
    setIdentity(selectedIdentity);
    setStep('location');
  };

  const handleLocationSelect = (selectedLocation: 'school' | 'outside') => {
    setLocation(selectedLocation);
    setStep('wheel');
  };

  const handleWheelFinish = (food: string) => {
    // Calculate reward
    const rand = Math.random();
    let reward: string | undefined;

    if (rand < 0.1) {
      reward = "今天辛苦啦，犒劳一杯奶茶";
    } else if (rand < 0.2) {
      reward = "今天辛苦啦，犒劳一顿水果捞";
    } else if (rand < 0.3) {
      reward = "今天辛苦啦，犒劳一个小蛋糕";
    }

    setResult({ food, reward });
    setStep('result');

    if (reward) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      confetti({
        particleCount: 50,
        spread: 45,
        origin: { y: 0.6 }
      });
    }
  };

  const reset = () => {
    setStep('location'); // Go back to location selection or identity? Usually location is fine.
    // Or maybe full reset? Let's go to location.
    setResult(null);
    // setLocation(null); // Keep location or reset? Let's keep identity, reset location.
    setLocation(null);
  };

  const currentItems = location === 'school' ? schoolFood : outsideFood;

  return (
    <div className="min-h-screen bg-orange-50 overflow-hidden relative font-sans text-gray-900">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20 pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-10 right-10 w-32 h-32 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-32 h-32 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4">
        {step === 'identity' && (
          <IdentityModal onSelect={handleIdentitySelect} />
        )}

        {step === 'location' && (
          <LocationModal onSelect={handleLocationSelect} />
        )}

        {step === 'wheel' && location && (
          <div className="flex flex-col items-center animate-fade-in">
            <h1 className="text-3xl md:text-4xl font-bold mb-8 text-gray-800 drop-shadow-sm">
              今天吃<span className="text-orange-600">什么</span>？
            </h1>
            <SpinWheel items={currentItems} onFinish={handleWheelFinish} />
            <button 
              onClick={() => setStep('location')}
              className="mt-8 text-gray-500 hover:text-gray-700 underline"
            >
              返回重新选择位置
            </button>
          </div>
        )}

        {step === 'result' && result && (
          <RewardModal 
            food={result.food} 
            reward={result.reward} 
            onClose={reset} 
          />
        )}
      </div>
    </div>
  );
}

export default App;

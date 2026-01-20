import { useState, useEffect } from 'react';

interface SlotCounterProps {
  totalSlots?: number;
  takenSlots?: number;
}

const SlotCounter = ({ totalSlots = 26, takenSlots = 17 }: SlotCounterProps) => {
  const [animatedWidth, setAnimatedWidth] = useState(0);
  const remainingSlots = totalSlots - takenSlots;
  const percentage = (takenSlots / totalSlots) * 100;

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedWidth(percentage);
    }, 500);
    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-muted-foreground">Slots Claimed</span>
        <span className="text-sm font-semibold text-primary">
          Only <span className="text-lg">{remainingSlots}</span> Slots Left!
        </span>
      </div>
      <div className="slot-bar">
        <div 
          className="slot-bar-fill"
          style={{ width: `${animatedWidth}%` }}
        />
      </div>
      <div className="flex justify-between mt-1 text-xs text-muted-foreground">
        <span>{takenSlots} claimed</span>
        <span>{totalSlots} total</span>
      </div>
    </div>
  );
};

export default SlotCounter;

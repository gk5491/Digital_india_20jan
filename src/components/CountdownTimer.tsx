import { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const targetDate = new Date('2026-01-26T23:59:59').getTime();

    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { value: timeLeft.days, label: 'Days' },
    { value: timeLeft.hours, label: 'Hours' },
    { value: timeLeft.minutes, label: 'Minutes' },
    { value: timeLeft.seconds, label: 'Seconds' },
  ];

  return (
    <div className="flex gap-2 md:gap-4 justify-center">
      {timeUnits.map((unit, index) => (
        <div key={unit.label} className="countdown-box text-center">
          <div className="text-2xl md:text-4xl font-display font-bold text-primary">
            {String(unit.value).padStart(2, '0')}
          </div>
          <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider">
            {unit.label}
          </div>
          {index < timeUnits.length - 1 && (
            <span className="hidden md:inline-block absolute -right-3 top-1/2 -translate-y-1/2 text-2xl text-primary/50">:</span>
          )}
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;

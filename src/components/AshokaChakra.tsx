import { forwardRef } from 'react';

interface AshokaChakraProps {
  className?: string;
  size?: number;
}

const AshokaChakra = forwardRef<SVGSVGElement, AshokaChakraProps>(
  ({ className = "", size = 120 }, ref) => {
    return (
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox="0 0 100 100"
        className={`ashoka-chakra ${className}`}
      >
        {/* Outer circle */}
        <circle
          cx="50"
          cy="50"
          r="48"
          fill="none"
          stroke="hsl(222, 60%, 45%)"
          strokeWidth="2"
        />
        {/* Inner circle */}
        <circle
          cx="50"
          cy="50"
          r="8"
          fill="hsl(222, 60%, 45%)"
        />
        {/* 24 spokes */}
        {Array.from({ length: 24 }).map((_, i) => (
          <line
            key={i}
            x1="50"
            y1="50"
            x2="50"
            y2="8"
            stroke="hsl(222, 60%, 45%)"
            strokeWidth="2"
            transform={`rotate(${i * 15} 50 50)`}
          />
        ))}
        {/* Small circles between spokes */}
        {Array.from({ length: 24 }).map((_, i) => (
          <circle
            key={`dot-${i}`}
            cx="50"
            cy="18"
            r="2"
            fill="hsl(222, 60%, 45%)"
            transform={`rotate(${i * 15 + 7.5} 50 50)`}
          />
        ))}
      </svg>
    );
  }
);

AshokaChakra.displayName = 'AshokaChakra';

export default AshokaChakra;

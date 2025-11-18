'use client';

import { Pin } from '@/types';
import { PinCard } from './PinCard';
import { useEffect, useRef, useState } from 'react';

interface MasonryGridProps {
  pins: Pin[];
}

export function MasonryGrid({ pins }: MasonryGridProps) {
  const [columns, setColumns] = useState(4);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateColumns = () => {
      const width = window.innerWidth;
      if (width < 640) setColumns(2);
      else if (width < 1024) setColumns(3);
      else if (width < 1536) setColumns(4);
      else setColumns(5);
    };

    updateColumns();
    window.addEventListener('resize', updateColumns);
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  // Distribusi pins ke kolom
  const columnPins: Pin[][] = Array.from({ length: columns }, () => []);
  pins.forEach((pin, index) => {
    columnPins[index % columns].push(pin);
  });

  return (
    <div ref={containerRef} className="w-full">
      <div className="flex gap-4">
        {columnPins.map((colPins, colIndex) => (
          <div key={colIndex} className="flex-1 flex flex-col gap-4">
            {colPins.map((pin) => (
              <PinCard key={pin.id} pin={pin} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

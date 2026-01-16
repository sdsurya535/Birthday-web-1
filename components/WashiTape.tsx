
import React from 'react';
import { WASHI_COLORS } from '../constants';

interface WashiTapeProps {
  className?: string;
  colorIndex?: number;
}

export const WashiTape: React.FC<WashiTapeProps> = ({ className = '', colorIndex = 0 }) => {
  const color = WASHI_COLORS[colorIndex % WASHI_COLORS.length];
  return (
    <div className={`h-8 w-32 border-dashed border-gray-400/30 border-y shadow-sm washi-jagged ${color} ${className}`}>
      <div className="w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
    </div>
  );
};

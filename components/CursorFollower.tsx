
import React, { useState, useEffect } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CURSOR_SIZE = 12;

export const CursorFollower: React.FC = () => {
  const [items, setItems] = useState<{ id: number; type: 'star' | 'heart'; x: number; y: number }[]>([]);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const newItem = {
        id: Date.now(),
        type: Math.random() > 0.5 ? 'star' : 'heart' as const,
        x: e.clientX,
        y: e.clientY,
      };
      
      setItems(prev => [...prev.slice(-15), newItem]);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0.8, scale: 0 }}
          animate={{ opacity: 0, scale: 1.5, y: item.y - 50 }}
          transition={{ duration: 1 }}
          style={{
            position: 'absolute',
            left: item.x - 10,
            top: item.y - 10,
            color: item.type === 'star' ? '#facc15' : '#f472b6',
            fontSize: '20px'
          }}
        >
          {item.type === 'star' ? '✦' : '❤'}
        </motion.div>
      ))}
      <FollowerPoint />
    </div>
  );
};

const FollowerPoint = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 700 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveMouse = (e: MouseEvent) => {
      mouseX.set(e.clientX - CURSOR_SIZE / 2);
      mouseY.set(e.clientY - CURSOR_SIZE / 2);
    };
    window.addEventListener('mousemove', moveMouse);
    return () => window.removeEventListener('mousemove', moveMouse);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{
        x: springX,
        y: springY,
      }}
      className="w-4 h-4 bg-pink-400 rounded-full mix-blend-difference absolute pointer-events-none"
    />
  );
};

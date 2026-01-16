
import React from 'react';
import { motion } from 'framer-motion';

interface ScrapbookPageProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
}

export const ScrapbookPage: React.FC<ScrapbookPageProps> = ({ children, id, className = "" }) => {
  return (
    <motion.section
      id={id}
      initial={{ rotateY: -15, opacity: 0, scale: 0.95, originX: 0 }}
      whileInView={{ rotateY: 0, opacity: 1, scale: 1 }}
      viewport={{ once: false, margin: "-100px" }}
      transition={{ 
        type: "spring", 
        stiffness: 40, 
        damping: 15,
        duration: 0.8 
      }}
      className={`min-h-screen relative flex items-center justify-center py-20 px-4 md:px-20 perspective-1000 ${className}`}
    >
      <div className="w-full max-w-5xl bg-[#fffdf7] shadow-[20px_20px_60px_rgba(0,0,0,0.1),-5px_-5px_30px_rgba(255,255,255,0.8)] p-8 md:p-16 rounded-sm border border-gray-100 paper-texture relative overflow-hidden">
        {/* Left binding dots */}
        <div className="absolute left-4 top-0 bottom-0 flex flex-col justify-around py-10">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="w-4 h-4 rounded-full bg-gray-200 border-inner border shadow-inner" />
          ))}
        </div>
        {children}
      </div>
    </motion.section>
  );
};

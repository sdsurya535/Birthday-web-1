
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ScrapbookPage } from './components/ScrapbookPage';
import { Timeline } from './components/Timeline';
import { Guestbook } from './components/Guestbook';
import { CursorFollower } from './components/CursorFollower';
import { WashiTape } from './components/WashiTape';

const BIRTHDAY_PERSON = "Alex";

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  return (
    <div className="relative min-h-screen">
      <CursorFollower />

      {/* Hero Header Overlay */}
      <motion.div 
        style={{ opacity }}
        className="fixed top-10 left-0 right-0 z-40 text-center pointer-events-none"
      >
        <span className="handwritten text-3xl text-pink-400 bg-white/80 px-4 py-1 rounded-full shadow-sm">
          Scroll to flip the pages...
        </span>
      </motion.div>

      <main className="snap-y snap-mandatory h-screen overflow-y-auto overflow-x-hidden">
        
        {/* Page 1: Hero */}
        <ScrapbookPage className="snap-start">
          <div className="flex flex-col md:flex-row items-center gap-12 relative">
            <div className="relative">
              {/* Photo Frame */}
              <div className="w-64 h-80 bg-white p-3 shadow-2xl border border-gray-200 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                <img 
                  src={`https://picsum.photos/seed/${BIRTHDAY_PERSON}/600/800`} 
                  alt={BIRTHDAY_PERSON}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
                <WashiTape className="absolute -top-4 -right-8 rotate-45" colorIndex={0} />
                <WashiTape className="absolute -bottom-4 -left-8 -rotate-12" colorIndex={2} />
              </div>
              <div className="absolute -top-10 -left-10 w-24 h-24 bg-[url('https://www.transparenttextures.com/patterns/coffee-stain.png')] opacity-40 pointer-events-none" />
            </div>

            <div className="flex-1 text-center md:text-left">
              <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="journal-font text-6xl md:text-8xl text-gray-800 leading-tight"
              >
                Happy Birthday <br />
                <span className="text-pink-500 underline decoration-wavy decoration-yellow-300">{BIRTHDAY_PERSON}!</span>
              </motion.h1>
              <motion.p 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="handwritten text-3xl text-gray-600 mt-6 max-w-lg"
              >
                Here's a collection of our favorite moments together. I hope this year brings you as much joy as you've brought to mine.
              </motion.p>
            </div>
          </div>
        </ScrapbookPage>

        {/* Page 2: Timeline */}
        <ScrapbookPage className="snap-start">
          <div className="relative">
             <div className="absolute -top-10 right-0 flex gap-2">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-500 shadow-sm transform -rotate-12">★</div>
                <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center text-pink-500 shadow-sm transform rotate-12">❤</div>
             </div>
             <h2 className="journal-font text-5xl text-center mb-16 text-gray-800">Our Story Together</h2>
             <Timeline />
          </div>
        </ScrapbookPage>

        {/* Page 3: Guestbook */}
        <ScrapbookPage className="snap-start">
          <div>
            <div className="text-center mb-12">
              <h2 className="journal-font text-6xl text-gray-800 mb-4">Sign the Guestbook</h2>
              <p className="handwritten text-2xl text-gray-500 italic">Leave a little note for the birthday star!</p>
            </div>
            <Guestbook birthdayPerson={BIRTHDAY_PERSON} />
          </div>
        </ScrapbookPage>

        {/* Page 4: Closing */}
        <ScrapbookPage className="snap-start">
          <div className="text-center flex flex-col items-center justify-center space-y-8">
            <div className="relative group">
               <div className="absolute inset-0 bg-pink-100 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity" />
               <motion.div
                 animate={{ scale: [1, 1.1, 1] }}
                 transition={{ repeat: Infinity, duration: 2 }}
                 className="relative z-10 text-9xl"
               >
                 🎂
               </motion.div>
            </div>
            <h2 className="journal-font text-7xl text-gray-800">Cheers to You!</h2>
            <p className="handwritten text-4xl text-gray-600 max-w-xl mx-auto">
              You're not just a year older, you're a year cooler, wiser, and more loved. 
            </p>
            <div className="pt-10 flex gap-6">
               <button 
                 onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                 className="handwritten text-2xl text-pink-500 hover:underline"
               >
                 Back to the beginning
               </button>
            </div>
            <WashiTape className="mt-20 opacity-40" colorIndex={4} />
          </div>
        </ScrapbookPage>
      </main>

      {/* Background Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1] opacity-30 select-none">
        <div className="absolute top-[10%] left-[5%] text-4xl transform -rotate-12">✿</div>
        <div className="absolute top-[60%] right-[8%] text-4xl transform rotate-45">✨</div>
        <div className="absolute bottom-[20%] left-[12%] text-5xl transform -rotate-45">🌿</div>
        <div className="absolute bottom-[5%] right-[20%] text-6xl">☼</div>
      </div>
    </div>
  );
};

export default App;

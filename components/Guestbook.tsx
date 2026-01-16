
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GuestbookEntry } from '../types';
import { WashiTape } from './WashiTape';
import { getBirthdayGreetingSuggestion } from '../services/gemini';

export const Guestbook: React.FC<{ birthdayPerson: string }> = ({ birthdayPerson }) => {
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    // Initial dummy data
    const mockEntries: GuestbookEntry[] = [
      { id: '1', name: 'Sarah', message: 'Happy birthday Alex! You are the best!', timestamp: Date.now(), rotation: -2 },
      { id: '2', name: 'Mike', message: 'To more adventures and late-night snacks!', timestamp: Date.now(), rotation: 3 },
    ];
    setEntries(mockEntries);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newEntry: GuestbookEntry = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      message,
      timestamp: Date.now(),
      rotation: Math.random() * 10 - 5,
    };

    setEntries([newEntry, ...entries]);
    setName('');
    setMessage('');
  };

  const handleAISuggest = async () => {
    setIsGenerating(true);
    const suggestion = await getBirthdayGreetingSuggestion(birthdayPerson);
    setMessage(suggestion);
    setIsGenerating(false);
  };

  return (
    <div className="w-full flex flex-col md:flex-row gap-10">
      {/* Form Side */}
      <div className="w-full md:w-1/3">
        <div className="bg-yellow-50 p-6 shadow-lg border-2 border-dashed border-yellow-200 rounded-lg relative">
          <WashiTape className="absolute -top-4 left-1/2 -translate-x-1/2" colorIndex={1} />
          <h3 className="journal-font text-3xl mb-6 text-yellow-800">Leave a Note</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="handwritten text-xl block text-gray-600 mb-1">Your Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2 border-b-2 border-gray-300 bg-transparent focus:border-pink-400 outline-none handwritten text-2xl"
                placeholder="Someone special..."
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="handwritten text-xl block text-gray-600">Your Wish</label>
                <button 
                  type="button" 
                  onClick={handleAISuggest}
                  disabled={isGenerating}
                  className="text-sm bg-pink-100 text-pink-600 px-2 py-1 rounded hover:bg-pink-200 transition-colors handwritten"
                >
                  {isGenerating ? 'Thinking...' : '✨ Magic Prompt'}
                </button>
              </div>
              <textarea 
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-2 border-2 border-gray-300 bg-transparent focus:border-pink-400 outline-none handwritten text-2xl resize-none rounded-md"
                placeholder="Write something sweet..."
              />
            </div>
            <button 
              type="submit"
              className="w-full py-2 bg-pink-400 text-white journal-font text-2xl rounded-md shadow-md hover:bg-pink-500 transform hover:scale-105 transition-all"
            >
              Pin it!
            </button>
          </form>
        </div>
      </div>

      {/* Grid Side */}
      <div className="w-full md:w-2/3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-h-[600px] overflow-y-auto p-4 custom-scrollbar">
          <AnimatePresence initial={false}>
            {entries.map((entry) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
                animate={{ opacity: 1, scale: 1, rotate: entry.rotation }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="bg-white p-6 shadow-md border border-gray-100 rounded-sm relative group"
                style={{ transform: `rotate(${entry.rotation}deg)` }}
              >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-red-400 rounded-full shadow-inner border-2 border-white" title="Pinned!" />
                <p className="handwritten text-2xl text-gray-700 italic mb-4">"{entry.message}"</p>
                <div className="flex justify-end">
                  <span className="journal-font text-xl text-pink-500">— {entry.name}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

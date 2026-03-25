import { useState, useEffect } from 'react';
import { liveStats } from '../data/reviewsData';

export default function LiveCounter() {
  const [viewers, setViewers] = useState(liveStats.viewing);

  useEffect(() => {
    const interval = setInterval(() => {
      setViewers(prev => prev + Math.floor(Math.random() * 5) - 2);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col sm:flex-row gap-3 mt-8">
      <div className="bg-stone-50 text-stone-600 font-body font-medium px-4 py-2 text-sm flex items-center gap-2 border border-stone-200">
        <div className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </div>
        <strong className="text-stone-900">{viewers}</strong> viewing now
      </div>
      <div className="bg-stone-50 text-stone-600 font-body font-medium px-4 py-2 text-sm flex items-center gap-2 border border-stone-200">
        <strong className="text-stone-900">{liveStats.purchased24h}</strong> purchased today
      </div>
    </div>
  );
}

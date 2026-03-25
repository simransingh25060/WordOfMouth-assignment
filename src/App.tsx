import { useState } from 'react';
import Header from './components/Header';
import ProductHero from './components/ProductHero';
import ReviewVariation1 from './components/ReviewVariation1';
import ReviewVariation2 from './components/ReviewVariation2';
import ReviewVariation3 from './components/ReviewVariation3';
import ReviewVariation4 from './components/ReviewVariation4';

function App() {
  const [activeTab, setActiveTab] = useState(1);

  const tabs = [
    { id: 1, name: "Editorial Grid" },
    { id: 2, name: "Featured Hero" },
    { id: 3, name: "Community Wall" },
    { id: 4, name: "Dark Editorial" },
  ];

  return (
    <div className="min-h-screen bg-white font-body">
      <Header />
      <main>
        <ProductHero />


        <div className="sticky top-20 z-40 bg-white border-b border-stone-200">
          <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-14">
            <span className="font-body text-[10px] font-bold text-stone-400 tracking-[0.25em] uppercase hidden sm:block">Variation</span>
            <div className="flex gap-1 overflow-x-auto w-full sm:w-auto hide-scrollbar">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2 font-body text-[13px] font-medium whitespace-nowrap transition-all ${
                    activeTab === tab.id 
                      ? 'text-stone-900 border-b-2 border-stone-900' 
                      : 'text-stone-400 hover:text-stone-600'
                  }`}
                >
                  {tab.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {activeTab === 1 && <ReviewVariation1 />}
        {activeTab === 2 && <ReviewVariation2 />}
        {activeTab === 3 && <ReviewVariation3 />}
        {activeTab === 4 && <ReviewVariation4 />}
      </main>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}

export default App;

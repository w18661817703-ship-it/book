
import React from 'react';

interface BookCoverProps {
  onStart: () => void;
  isLoading: boolean;
}

const BookCover: React.FC<BookCoverProps> = ({ onStart, isLoading }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-amber-50">
      <div className="relative group perspective-1000">
        <div className="w-64 h-96 md:w-80 md:h-[30rem] bg-indigo-900 rounded-r-xl shadow-2xl flex flex-col items-center justify-between p-8 border-l-8 border-indigo-950 transition-transform duration-500 hover:rotate-y-12">
          <div className="text-center">
            <h2 className="text-white opacity-60 text-sm tracking-widest uppercase mb-4">A Magical Tale</h2>
            <div className="h-px w-12 bg-amber-400 mx-auto mb-6"></div>
            <h1 className="text-amber-400 serif text-3xl md:text-4xl font-bold leading-tight">
              A Suitcase Full of Sounds
            </h1>
          </div>
          
          <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
             <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-amber-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 11a9 9 0 0 1 9 9"/><path d="M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1"/></svg>
          </div>

          <div className="text-center">
            <p className="text-indigo-200 italic text-sm">Illustrated by Gemini AI</p>
          </div>
        </div>
        <div className="absolute -bottom-4 -right-4 w-full h-full bg-indigo-950/20 rounded-xl -z-10"></div>
      </div>

      <button
        onClick={onStart}
        disabled={isLoading}
        className={`mt-12 px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-full shadow-lg transform transition-all hover:scale-105 active:scale-95 flex items-center gap-3 ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            Creating your story...
          </>
        ) : (
          'Open the Suitcase'
        )}
      </button>
      
      <p className="mt-4 text-slate-400 text-sm">Requires API Key in environment</p>
    </div>
  );
};

export default BookCover;

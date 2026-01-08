
import React from 'react';

interface LoadingOverlayProps {
  status: string;
  progress: number;
  total: number;
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ status, progress, total }) => {
  const percentage = total > 0 ? Math.round((progress / total) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-indigo-900 text-white p-6">
      <div className="max-w-md w-full text-center">
        <div className="mb-8 relative flex justify-center">
           <div className="w-32 h-32 border-4 border-amber-400/20 border-t-amber-400 rounded-full animate-spin"></div>
           <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-amber-400">{percentage}%</span>
           </div>
        </div>
        
        <h2 className="text-2xl font-bold serif mb-2 text-amber-100">{status}</h2>
        <p className="text-indigo-200 mb-8">Gathering echoes from across the world into your suitcase...</p>
        
        <div className="w-full bg-indigo-950 h-2 rounded-full overflow-hidden mb-2">
          <div 
            className="bg-amber-400 h-full transition-all duration-500" 
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-indigo-300 font-mono">
           <span>{progress} ITEMS PROCESSED</span>
           <span>{total} TOTAL</span>
        </div>
        
        <div className="mt-12 text-sm italic text-indigo-400 bg-black/20 p-4 rounded-lg">
           "Wait for the whisper of the winds and the hum of the mountains..."
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;

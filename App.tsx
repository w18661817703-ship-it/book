
import React, { useState, useCallback } from 'react';
import { Storybook, GenerationStatus } from './types';
import { StoryService } from './services/gemini';
import BookCover from './components/BookCover';
import BookViewer from './components/BookViewer';
import LoadingOverlay from './components/LoadingOverlay';

const App: React.FC = () => {
  const [status, setStatus] = useState<GenerationStatus>(GenerationStatus.IDLE);
  const [book, setBook] = useState<Storybook | null>(null);
  const [progress, setProgress] = useState(0);
  const [totalSteps, setTotalSteps] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const startGeneration = useCallback(async () => {
    setStatus(GenerationStatus.GENERATING_TEXT);
    setError(null);
    setProgress(0);
    setTotalSteps(1); // At least one step for text

    const service = new StoryService();

    try {
      // 1. Generate the story structure
      const story = await service.generateStory();
      setBook(story);
      setProgress(1);
      setTotalSteps(1 + story.pages.length);
      setStatus(GenerationStatus.GENERATING_IMAGES);

      // 2. Generate images for each page
      const updatedPages = [...story.pages];
      for (let i = 0; i < updatedPages.length; i++) {
        const page = updatedPages[i];
        
        // Skip image generation for endpapers if they are meant to be patterns
        if (page.type === 'endpaper') {
          setProgress(prev => prev + 1);
          continue;
        }

        const imageUrl = await service.generateImage(page.imagePrompt);
        updatedPages[i] = { ...page, imageUrl };
        
        // Update current book state to show progress incrementally
        setBook({ ...story, pages: [...updatedPages] });
        setProgress(prev => prev + 1);
      }

      setStatus(GenerationStatus.COMPLETED);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred during creation.');
      setStatus(GenerationStatus.ERROR);
    }
  }, []);

  const handleRestart = () => {
    setStatus(GenerationStatus.IDLE);
    setBook(null);
    setProgress(0);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden">
      {status === GenerationStatus.IDLE && (
        <BookCover onStart={startGeneration} isLoading={false} />
      )}

      {(status === GenerationStatus.GENERATING_TEXT || status === GenerationStatus.GENERATING_IMAGES) && (
        <LoadingOverlay 
          status={status === GenerationStatus.GENERATING_TEXT ? "Writing the Story..." : "Illustrating the Magic..."}
          progress={progress}
          total={totalSteps}
        />
      )}

      {status === GenerationStatus.COMPLETED && book && (
        <BookViewer book={book} onRestart={handleRestart} />
      )}

      {status === GenerationStatus.ERROR && (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
          <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md border border-red-100">
            <div className="w-16 h-16 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
               <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            </div>
            <h2 className="text-xl font-bold text-slate-800 mb-2">Oh no! Something went wrong</h2>
            <p className="text-slate-500 mb-6">{error}</p>
            <button 
              onClick={handleRestart}
              className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-all"
            >
              Try Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;


import React, { useState } from 'react';
import { Storybook, BookPage } from '../types';

interface BookViewerProps {
  book: Storybook;
  onRestart: () => void;
}

const BookViewer: React.FC<BookViewerProps> = ({ book, onRestart }) => {
  const [currentPage, setCurrentPage] = useState(0);

  // Updated Layout for 12 Pages:
  // S0: [Empty | Front Cover] (p0)
  // S1: [Inner Cover 1 | Inner Cover 2] (p1, p2)
  // S2: [Content 1 | Content 2] (p3, p4)
  // S3: [Content 3 | Content 4] (p5, p6)
  // S4: [Content 5 | Content 6] (p7, p8)
  // S5: [Content 7 | Content 8] (p9, p10)
  // S6: [Back Cover | Empty] (p11)
  
  const spreads: { left: BookPage | null; right: BookPage | null }[] = [];
  
  // Spread 0: Front Cover
  spreads.push({ left: null, right: book.pages[0] || null });
  
  // Spread 1: Two Inner Covers
  spreads.push({ left: book.pages[1] || null, right: book.pages[2] || null });
  
  // Spreads for 8 content pages (p3 to p10)
  for (let i = 0; i < 4; i++) {
    spreads.push({ 
      left: book.pages[3 + i*2] || null, 
      right: book.pages[3 + i*2 + 1] || null 
    });
  }
  
  // Last Spread: Back Cover
  spreads.push({ left: book.pages[11] || null, right: null });

  const totalSpreads = spreads.length;

  const nextPage = () => setCurrentPage(p => Math.min(p + 1, totalSpreads - 1));
  const prevPage = () => setCurrentPage(p => Math.max(p - 1, 0));

  const exportForInDesign = () => {
    // Generate CSV content for InDesign Data Merge
    const headers = "Page_Number,Type,Text,Image_Prompt\n";
    const rows = book.pages.map((p, i) => {
      const text = p.text?.replace(/"/g, '""') || "";
      const prompt = p.imagePrompt.replace(/"/g, '""');
      return `${i + 1},${p.type},"${text}","${prompt}"`;
    }).join("\n");
    
    const csvContent = "data:text/csv;charset=utf-8," + headers + rows;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Suitcase_Sounds_InDesign_Export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const currentSpread = spreads[currentPage];

  const PageContent = ({ page, side }: { page: BookPage | null, side: 'left' | 'right' }) => {
    if (!page) return <div className="w-full h-full bg-slate-100 flex items-center justify-center text-slate-300 italic text-sm">Empty</div>;

    const isCover = page.type === 'cover' || page.type === 'back_cover';

    return (
      <div className={`w-full h-full flex flex-col p-6 md:p-10 relative overflow-hidden
        ${isCover ? 'bg-indigo-950 text-white' : 'bg-white text-slate-800'}
        ${side === 'left' ? 'rounded-l-lg border-r border-slate-200 shadow-inner' : 'rounded-r-lg border-l border-slate-200 shadow-inner'}
      `}>
        {page.imageUrl && (
          <div className="flex-1 w-full rounded-md overflow-hidden mb-4 shadow-md bg-slate-100">
            <img src={page.imageUrl} alt="Illustration" className="w-full h-full object-cover" />
          </div>
        )}
        
        <div className="flex flex-col justify-center min-h-[120px]">
           {page.type === 'cover' && <h1 className="serif text-2xl font-bold mb-2 text-amber-400">{book.title}</h1>}
           {page.text && (
             <p className={`text-sm md:text-base leading-relaxed ${isCover ? 'text-indigo-100' : 'text-slate-600'}`}>
                {page.text}
             </p>
           )}
           {page.type === 'cover' && <p className="mt-4 text-amber-200 text-[10px] tracking-widest uppercase">By {book.author}</p>}
        </div>

        <div className={`absolute bottom-2 ${side === 'left' ? 'left-4' : 'right-4'} text-[10px] opacity-20 font-mono`}>
          PG {book.pages.indexOf(page) + 1}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-4">
      <div className="w-full max-w-5xl">
        <div className="flex flex-wrap gap-4 justify-between items-center mb-6">
          <div className="flex gap-4">
            <button onClick={onRestart} className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors text-sm font-medium flex items-center gap-2 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              New Book
            </button>
            <button 
              onClick={exportForInDesign}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium flex items-center gap-2 shadow-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              Export for InDesign (.csv)
            </button>
          </div>
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-200/50 px-3 py-1 rounded-full">
            Preview Mode • Spread {currentPage + 1} / {totalSpreads}
          </div>
        </div>

        <div className="relative flex w-full aspect-[16/10] max-h-[70vh] shadow-2xl rounded-xl overflow-hidden bg-white">
           <div className="flex w-full h-full">
             <div className="w-1/2 h-full">
                <PageContent page={currentSpread.left} side="left" />
             </div>
             <div className="w-1/2 h-full">
                <PageContent page={currentSpread.right} side="right" />
             </div>
           </div>

           <button 
              onClick={prevPage}
              disabled={currentPage === 0}
              className={`absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-black/5 to-transparent flex items-center justify-center transition-all ${currentPage === 0 ? 'opacity-0 cursor-default' : 'opacity-100'}`}
           >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
           </button>
           <button 
              onClick={nextPage}
              disabled={currentPage === totalSpreads - 1}
              className={`absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-black/5 to-transparent flex items-center justify-center transition-all ${currentPage === totalSpreads - 1 ? 'opacity-0 cursor-default' : 'opacity-100'}`}
           >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
           </button>
        </div>

        <div className="mt-8 p-4 bg-amber-50 border border-amber-100 rounded-xl flex gap-3 items-start">
           <div className="p-2 bg-amber-200 rounded-lg text-amber-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
           </div>
           <div>
              <h4 className="font-bold text-amber-900 text-sm">InDesign Export Ready</h4>
              <p className="text-amber-800/80 text-xs mt-1">
                Your 12-page book is structured as: 1 Front Cover, 2 Decorative Inner Covers, 8 Content Pages, and 1 Back Cover. Use the CSV export for high-speed layout creation in InDesign.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default BookViewer;

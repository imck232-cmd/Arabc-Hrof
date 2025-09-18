import React, { useEffect, useState } from 'react';
import type { Letter } from '../types';
import CloseIcon from './icons/CloseIcon';

interface LetterDetailModalProps {
  letter: Letter;
  onClose: () => void;
}

const LetterDetailModal: React.FC<LetterDetailModalProps> = ({ letter, onClose }) => {
  const [activeTab, setActiveTab] = useState('draw');

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const tabs = [
    { id: 'draw', label: 'رسم الحرف' },
    { id: 'color', label: 'تلوين الحرف' },
    { id: 'forms', label: 'أشكال الحرف' },
    { id: 'sounds', label: 'الأصوات' },
    { id: 'words', label: 'أمثلة' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'draw':
        return (
          <div className="flex justify-center items-center p-4 bg-white rounded-lg border h-64 sm:h-80">
            <img src={letter.drawingTrace} alt={`Trace of ${letter.char}`} className="w-full h-full object-contain" />
          </div>
        );
      case 'color':
        return (
           <div className="flex justify-center items-center p-4 bg-white rounded-lg border h-64 sm:h-80">
            <img src={letter.coloringPage} alt={`Coloring page for ${letter.char}`} className="w-full h-full object-contain" />
          </div>
        );
      case 'forms':
        return (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <p className="text-3xl">{letter.forms.isolated}</p>
              <p className="text-slate-500 text-sm mt-1">منفصل</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <p className="text-3xl">{letter.forms.initial}</p>
              <p className="text-slate-500 text-sm mt-1">أولي</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <p className="text-3xl">{letter.forms.medial}</p>
              <p className="text-slate-500 text-sm mt-1">وسطي</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <p className="text-3xl">{letter.forms.final}</p>
              <p className="text-slate-500 text-sm mt-1">نهائي</p>
            </div>
          </div>
        );
      case 'sounds':
        return (
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <p className="text-4xl text-teal-700">{letter.sounds.fatha}</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <p className="text-4xl text-teal-700">{letter.sounds.damma}</p>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border">
              <p className="text-4xl text-teal-700">{letter.sounds.kasra}</p>
            </div>
          </div>
        );
      case 'words':
        return (
          <div className="space-y-3">
            <div className="bg-white p-4 rounded-lg shadow-sm border flex justify-between items-center">
              <div>
                <p className="text-2xl text-teal-800" lang="ar">{letter.words.initial.word}</p>
                <p className="text-slate-500">{letter.words.initial.meaning}</p>
              </div>
              <span className="text-sm bg-teal-100 text-teal-700 font-semibold px-2 py-1 rounded-full">أولي</span>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border flex justify-between items-center">
              <div>
                <p className="text-2xl text-teal-800" lang="ar">{letter.words.medial.word}</p>
                <p className="text-slate-500">{letter.words.medial.meaning}</p>
              </div>
              <span className="text-sm bg-teal-100 text-teal-700 font-semibold px-2 py-1 rounded-full">وسطي</span>
            </div>
            <div className="bg-white p-4 rounded-lg shadow-sm border flex justify-between items-center">
              <div>
                <p className="text-2xl text-teal-800" lang="ar">{letter.words.final.word}</p>
                <p className="text-slate-500">{letter.words.final.meaning}</p>
              </div>
              <span className="text-sm bg-teal-100 text-teal-700 font-semibold px-2 py-1 rounded-full">نهائي</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };
  
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-4 z-50"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="letter-modal-title"
    >
      <div
        className="bg-amber-50 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 sm:p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-500 hover:text-teal-600 transition-colors duration-200 z-10 p-2 rounded-full hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-400"
            aria-label="إغلاق"
          >
            <CloseIcon />
          </button>
          <header className="text-center">
            <h2 id="letter-modal-title" className="text-6xl sm:text-7xl font-bold text-teal-700">{letter.char}</h2>
            <p className="text-2xl sm:text-3xl font-semibold text-slate-600 mt-2">{letter.name}</p>
          </header>
        </div>

        <div className="border-b border-slate-200 px-4 sm:px-8">
          <nav className="flex -mb-px space-x-4" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap py-3 px-2 sm:px-4 border-b-4 text-sm sm:text-base font-medium transition-colors duration-200 focus:outline-none ${
                  activeTab === tab.id
                    ? 'border-teal-500 text-teal-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
                }`}
                aria-current={activeTab === tab.id ? 'page' : undefined}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6 sm:p-8 bg-slate-50/50 flex-grow">
            {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default LetterDetailModal;
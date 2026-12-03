import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

interface BackToTopProps {
  lang?: 'ID' | 'EN';
}

export const BackToTop: React.FC<BackToTopProps> = ({ lang = 'ID' }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 560);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={lang === 'ID' ? 'Kembali ke atas' : 'Back to top'}
      title={lang === 'ID' ? 'Kembali ke atas' : 'Back to top'}
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 p-3 rounded-full bg-stone-900/85 hover:bg-stone-900 text-[#E8D7BE] border border-stone-700/70 backdrop-blur-md shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 animate-fade-up focus:outline-none focus:ring-2 focus:ring-[#C2A374]"
    >
      <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
    </button>
  );
};

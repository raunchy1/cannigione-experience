'use client';

import { useLanguage } from '@/lib/LanguageContext';

interface LanguageSwitcherProps {
  scrolled?: boolean;
  mobile?: boolean;
}

const flags = {
  it: {
    label: 'IT',
    svg: (
      <svg width="24" height="16" viewBox="0 0 24 16" className="block">
        <rect width="8" height="16" fill="#009246"/>
        <rect x="8" width="8" height="16" fill="#FFFFFF"/>
        <rect x="16" width="8" height="16" fill="#CE2B37"/>
      </svg>
    )
  },
  en: {
    label: 'EN',
    svg: (
      <svg width="24" height="16" viewBox="0 0 60 40" className="block">
        <rect width="60" height="40" fill="#012169"/>
        <path d="M0,0 L60,40 M60,0 L0,40" 
          stroke="white" strokeWidth="6"/>
        <path d="M0,0 L60,40 M60,0 L0,40" 
          stroke="#C8102E" strokeWidth="4"/>
        <path d="M30,0 V40 M0,20 H60" 
          stroke="white" strokeWidth="10"/>
        <path d="M30,0 V40 M0,20 H60" 
          stroke="#C8102E" strokeWidth="6"/>
      </svg>
    )
  },
  de: {
    label: 'DE',
    svg: (
      <svg width="24" height="16" viewBox="0 0 24 16">
        <rect width="24" height="5.33" fill="#000000"/>
        <rect y="5.33" width="24" height="5.33" fill="#DD0000"/>
        <rect y="10.67" width="24" height="5.33" fill="#FFCE00"/>
      </svg>
    )
  }
};

const langNames: Record<string, string> = {
  it: 'Italiano',
  en: 'English',
  de: 'Deutsch'
};

export default function LanguageSwitcher({ scrolled = false, mobile = false }: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguage();

  if (mobile) {
    // Mobile fullscreen menu version
    return (
      <div 
        className="flex items-center justify-center gap-3 mt-6"
        style={{ padding: '6px 8px' }}
      >
        {(['it', 'en', 'de'] as const).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            title={langNames[l]}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all duration-200 ${
              lang === l 
                ? 'bg-white/20 border-white/40' 
                : 'bg-transparent border-white/20 hover:border-white/40'
            }`}
          >
            <span className="flex rounded-sm overflow-hidden shadow-md">
              {flags[l].svg}
            </span>
            <span className={`font-[Jost] text-sm font-medium tracking-wider ${
              lang === l ? 'text-white' : 'text-white/60'
            }`}>
              {flags[l].label}
            </span>
          </button>
        ))}
      </div>
    );
  }

  // Desktop navbar version
  return (
    <div 
      className="flex items-center gap-1 rounded-full transition-all duration-300"
      style={{
        padding: '4px 6px',
        background: scrolled ? 'rgba(10,22,40,0.08)' : 'rgba(255,255,255,0.08)',
        border: scrolled ? '1px solid rgba(10,22,40,0.12)' : '1px solid rgba(255,255,255,0.12)',
      }}
    >
      {(['it', 'en', 'de'] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          title={langNames[l]}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border-none cursor-pointer transition-all duration-200 ${
            lang === l 
              ? (scrolled ? 'bg-[rgba(10,22,40,0.12)]' : 'bg-[rgba(255,255,255,0.15)]')
              : 'bg-transparent hover:bg-[rgba(128,128,128,0.08)]'
          }`}
        >
          <span className="flex rounded-sm overflow-hidden shadow-sm">
            {flags[l].svg}
          </span>
          <span 
            className="font-[Jost] text-[11px] font-medium tracking-wider transition-colors duration-200"
            style={{
              color: lang === l 
                ? (scrolled ? '#0A1628' : '#FFFFFF')
                : (scrolled ? 'rgba(10,22,40,0.5)' : 'rgba(255,255,255,0.5)')
            }}
          >
            {flags[l].label}
          </span>
        </button>
      ))}
    </div>
  );
}

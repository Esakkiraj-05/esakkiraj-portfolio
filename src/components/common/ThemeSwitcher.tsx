import React, { useState } from 'react';
import { Palette, Check } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/content';

interface ThemeSwitcherProps {
  currentTheme: string;
  onSelectTheme: (themeId: string) => void;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ currentTheme, onSelectTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Expanded Palette Tray */}
      {isOpen && (
        <div className="absolute bottom-16 right-0 w-64 p-3 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800">
            <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
              Color Palette (6)
            </span>
            <span className="text-[10px] font-mono text-slate-500">2D + 3D Sync</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {PORTFOLIO_DATA.themes.map((theme) => {
              const active = theme.id === currentTheme;
              return (
                <button
                  key={theme.id}
                  onClick={() => {
                    onSelectTheme(theme.id);
                  }}
                  className={`flex items-center gap-2 p-2 rounded-xl text-left transition-all ${
                    active
                      ? 'bg-slate-800 border border-slate-600 text-white shadow-sm'
                      : 'hover:bg-slate-800/60 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full flex-shrink-0 border border-white/20 shadow-sm"
                    style={{ backgroundColor: theme.color }}
                  />
                  <span className="text-xs font-medium truncate font-sans">
                    {theme.name}
                  </span>
                  {active && <Check className="w-3.5 h-3.5 ml-auto text-emerald-400" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Change color theme"
        aria-expanded={isOpen}
        className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-slate-700/90 shadow-2xl backdrop-blur-xl text-white hover:scale-105 active:scale-95 transition-all group"
      >
        <Palette className="w-5 h-5 text-theme-primary transition-transform group-hover:rotate-45" />
        <span className="font-mono text-xs font-semibold hidden sm:inline">Theme</span>
        <span
          className="w-3 h-3 rounded-full border border-white/30"
          style={{
            backgroundColor:
              PORTFOLIO_DATA.themes.find((t) => t.id === currentTheme)?.color || '#F97316',
          }}
        />
      </button>
    </div>
  );
};

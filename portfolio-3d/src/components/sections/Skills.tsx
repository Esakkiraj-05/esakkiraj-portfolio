import React from 'react';
import { ShieldCheck, Terminal, Network, Smartphone, Wrench } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/content';

export const Skills: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-theme-primary" aria-hidden="true" />;
      case 'Terminal':
        return <Terminal className="w-5 h-5 text-theme-primary" aria-hidden="true" />;
      case 'Network':
        return <Network className="w-5 h-5 text-theme-primary" aria-hidden="true" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5 text-theme-primary" aria-hidden="true" />;
      case 'Wrench':
      default:
        return <Wrench className="w-5 h-5 text-theme-primary" aria-hidden="true" />;
    }
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PORTFOLIO_DATA.skillGroups.map((group) => (
          <div
            key={group.title}
            className="p-6 rounded-3xl bg-slate-900/95 border border-slate-800 hover:border-theme-primary/40 transition-all duration-300  group flex flex-col"
          >
            {/* Card Header */}
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-theme-primary/15 border border-theme-primary/30 flex items-center justify-center transition-transform group-hover:scale-110 shrink-0">
                {getIcon(group.icon)}
              </div>
              <div>
                <h3 className="text-base font-bold font-display text-white">
                  {group.title}
                </h3>
                <p className="text-xs font-mono text-slate-400">
                  {group.subtitle}
                </p>
              </div>
            </div>

            {/* Skill Chips */}
            <ul className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill.name}
                  className="px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-mono text-slate-200 flex items-center gap-1.5"
                >
                  <span>{skill.name}</span>
                  {skill.note && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-theme-primary/15 text-theme-primary border border-theme-primary/30">
                      {skill.note}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

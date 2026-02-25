import React from 'react';
import { Cloud, CalendarDays, History, Waves } from 'lucide-react';
import { WEATHER_TABS } from '../../utils/constants';

const iconMap = {
  Cloud,
  CalendarDays,
  History,
  Waves,
};

const Sidebar = ({ activeTab, onTabChange }) => {
  return (
    <aside className="w-full lg:w-64 flex-shrink-0">
      <nav className="glass-card p-2">
        <ul className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
          {WEATHER_TABS.map((tab) => {
            const Icon = iconMap[tab.icon];
            const isActive = activeTab === tab.id;

            return (
              <li key={tab.id} className="flex-shrink-0">
                <button
                  onClick={() => onTabChange(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/30'
                      : 'text-white/60 hover:text-white hover:bg-white/[0.05] border border-transparent'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-accent-cyan' : ''}`} />
                  <span className="font-medium text-sm">{tab.label}</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;

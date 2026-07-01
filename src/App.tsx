import React from 'react';
import { CalendarProvider, useCalendar } from './context/CalendarContext';
import { SidebarConverter } from './components/SidebarConverter';
import { MonthGrid } from './components/MonthGrid';
import { YearGridOverview } from './components/YearGridOverview';
import { EventModal } from './components/EventModal';
import { Calendar as CalendarIcon, Grid, Globe, Moon } from 'lucide-react';

const AppContent: React.FC = () => {
  const { viewMode, setViewMode } = useCalendar();

  return (
    <div className="min-h-screen flex flex-col p-4 md:p-8 max-w-7xl mx-auto w-full gap-6">
      
      {/* Cosmic App Header */}
      <header className="glass-panel rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 relative overflow-hidden group">
        {/* Glow behind logo */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-neon-purple/20 to-neon-cyan/20 blur-2xl group-hover:scale-110 transition-transform duration-500" />
        
        <div className="flex items-center gap-3.5 relative z-10">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-neon-purple to-neon-cyan p-0.5 flex items-center justify-center shadow-lg shadow-neon-purple/20">
            <div className="w-full h-full rounded-[14px] bg-cosmic-dark flex items-center justify-center">
              <Moon className="w-6 h-6 text-neon-cyan cosmic-glow-slow" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-2xl font-black text-white tracking-wide m-0">
                Antigravity IFC
              </h1>
              <span className="text-[10px] font-bold text-neon-cyan bg-neon-cyan/10 border border-neon-cyan/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                System v1.0
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">
              13-Month International Fixed Calendar alignment dashboard
            </p>
          </div>
        </div>

        {/* View Mode Toggle Controls */}
        <div className="flex items-center gap-2 relative z-10">
          <button
            onClick={() => setViewMode('month')}
            className={`py-2 px-4 text-xs font-bold rounded-xl border flex items-center gap-2 transition-all cursor-pointer ${
              viewMode === 'month'
                ? 'bg-gradient-to-r from-neon-purple to-neon-indigo text-white border-neon-purple shadow-lg shadow-neon-purple/20'
                : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:border-white/10'
            }`}
          >
            <CalendarIcon className="w-4 h-4" />
            Month View
          </button>
          <button
            onClick={() => setViewMode('year')}
            className={`py-2 px-4 text-xs font-bold rounded-xl border flex items-center gap-2 transition-all cursor-pointer ${
              viewMode === 'year'
                ? 'bg-gradient-to-r from-neon-purple to-neon-indigo text-white border-neon-purple shadow-lg shadow-neon-purple/20'
                : 'bg-white/5 border-white/5 text-slate-400 hover:text-white hover:border-white/10'
            }`}
          >
            <Grid className="w-4 h-4" />
            Yearly Grid
          </button>
        </div>
      </header>

      {/* Main Layout Grid */}
      <main className="flex flex-col lg:flex-row gap-6 items-start w-full">
        {/* Left pane: Calendar Views */}
        <div className="flex-1 w-full order-2 lg:order-1">
          {viewMode === 'month' ? <MonthGrid /> : <YearGridOverview />}
        </div>
        
        {/* Right pane: Sidebars, Converter & Settings */}
        <div className="w-full lg:w-auto order-1 lg:order-2 shrink-0">
          <SidebarConverter />
        </div>
      </main>

      {/* Event Details Dialog Overlay */}
      <EventModal />

      {/* Footer */}
      <footer className="mt-auto pt-8 pb-4 text-center border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-slate-500 text-xs">
          <Globe className="w-4 h-4 text-slate-600" />
          <span>Established on Cotsworth Calendar principles</span>
        </div>
        <p className="text-xs text-slate-500">
          Designed for maximum temporal consistency. Friday the 13th is a feature, not a bug.
        </p>
      </footer>
    </div>
  );
};

function App() {
  return (
    <CalendarProvider>
      <AppContent />
    </CalendarProvider>
  );
}

export default App;

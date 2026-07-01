import React, { useState } from 'react';
import { useCalendar } from '../context/CalendarContext';
import { 
  convertGregorianToIFC, 
  convertIFCToGregorian, 
  IFC_MONTHS, 
  formatIFCDateString
} from '../utils/calendar';
import type { IFCDateType } from '../utils/calendar';
import { 
  ArrowLeftRight, 
  Settings, 
  Trash2, 
  RefreshCw, 
  Info, 
  Sparkles,
  Check
} from 'lucide-react';

export const SidebarConverter: React.FC = () => {
  const { 
    todayIFC, 
    weekStart, 
    setWeekStart, 
    loadSampleEvents, 
    clearEvents, 
    events
  } = useCalendar();

  const [activeTab, setActiveTab] = useState<'g2f' | 'f2g'>('g2f');
  
  // Gregorian -> IFC State
  const [gregDateInput, setGregDateInput] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [g2fResult, setG2fResult] = useState<string | null>(null);

  // IFC -> Gregorian State
  const [ifcYearInput, setIfcYearInput] = useState<number>(new Date().getFullYear());
  const [ifcMonthInput, setIfcMonthInput] = useState<number>(0);
  const [ifcDayInput, setIfcDayInput] = useState<number>(1);
  const [ifcTypeInput, setIfcTypeInput] = useState<IFCDateType>('standard');
  const [f2gResult, setF2gResult] = useState<string | null>(null);

  // Convert Gregorian to IFC
  const handleG2FConvert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gregDateInput) return;
    
    // Split date string to avoid timezone offset shifts
    const [y, m, d] = gregDateInput.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    const ifc = convertGregorianToIFC(date, weekStart);
    setG2fResult(formatIFCDateString(ifc));
  };

  // Convert IFC to Gregorian
  const handleF2GConvert = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const gDate = convertIFCToGregorian(ifcYearInput, {
        type: ifcTypeInput,
        month: ifcMonthInput,
        day: ifcTypeInput === 'standard' ? ifcDayInput : 29
      });
      
      const options: Intl.DateTimeFormatOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      };
      setF2gResult(gDate.toLocaleDateString(undefined, options));
    } catch (err: any) {
      setF2gResult(`Error: ${err.message || 'Invalid calculation'}`);
    }
  };

  // Format today's Gregorian Date
  const getTodayGregorianString = () => {
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return new Date().toLocaleDateString(undefined, options);
  };

  return (
    <aside className="w-full lg:w-96 flex flex-col gap-6">
      {/* Today Panel */}
      <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 blur-2xl group-hover:scale-125 transition-transform duration-700" />
        <div className="flex items-center gap-2 text-neon-cyan mb-3">
          <Sparkles className="w-5 h-5 cosmic-glow-slow" />
          <span className="text-xs font-bold tracking-widest uppercase">Chronos Link</span>
        </div>
        <h3 className="text-sm text-slate-400 font-medium uppercase tracking-wider mb-1">Today's Date</h3>
        
        {/* IFC Date */}
        <div className="mb-4">
          <p className="text-xs text-neon-purple font-semibold uppercase tracking-wider mb-0.5">Fixed Calendar</p>
          <p className="text-2xl font-bold text-white leading-tight">
            {formatIFCDateString(todayIFC)}
          </p>
        </div>

        {/* Gregorian Date */}
        <div className="border-t border-white/5 pt-4">
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-0.5">Gregorian Calendar</p>
          <p className="text-sm font-medium text-slate-300">
            {getTodayGregorianString()}
          </p>
        </div>
      </div>

      {/* Converter Widget */}
      <div className="glass-panel rounded-2xl p-6 flex flex-col">
        <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-4">
          <ArrowLeftRight className="w-5 h-5 text-neon-purple" />
          <h2 className="text-lg font-bold text-white tracking-wide">Dual-Date Converter</h2>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 bg-slate-950/60 p-1 rounded-lg mb-5 border border-white/5">
          <button
            onClick={() => setActiveTab('g2f')}
            className={`py-2 text-xs font-semibold rounded-md transition-all duration-300 ${
              activeTab === 'g2f' 
                ? 'bg-gradient-to-r from-neon-purple to-neon-indigo text-white shadow-md shadow-neon-purple/10' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Gregorian ➔ IFC
          </button>
          <button
            onClick={() => setActiveTab('f2g')}
            className={`py-2 text-xs font-semibold rounded-md transition-all duration-300 ${
              activeTab === 'f2g' 
                ? 'bg-gradient-to-r from-neon-purple to-neon-indigo text-white shadow-md shadow-neon-purple/10' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            IFC ➔ Gregorian
          </button>
        </div>

        {/* Gregorian to IFC Form */}
        {activeTab === 'g2f' && (
          <form onSubmit={handleG2FConvert} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="greg-date" className="text-xs text-slate-400 font-semibold uppercase tracking-wide">
                Select Gregorian Date
              </label>
              <input
                id="greg-date"
                type="date"
                value={gregDateInput}
                onChange={(e) => setGregDateInput(e.target.value)}
                className="w-full bg-slate-950/60 border border-white/10 rounded-lg py-2.5 px-4 text-white text-sm focus:border-neon-purple focus:outline-none transition-all duration-300"
              />
            </div>
            
            <button
              type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-neon-cyan to-neon-indigo text-white text-sm font-semibold rounded-lg shadow-lg hover:shadow-neon-cyan/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              Convert to Fixed
            </button>

            {g2fResult && (
              <div className="mt-2 p-4 bg-slate-950/40 border border-white/5 rounded-lg">
                <p className="text-xs text-neon-cyan font-bold tracking-wider uppercase mb-1">IFC Conversion</p>
                <p className="text-sm font-bold text-white">{g2fResult}</p>
              </div>
            )}
          </form>
        )}

        {/* IFC to Gregorian Form */}
        {activeTab === 'f2g' && (
          <form onSubmit={handleF2GConvert} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="ifc-year" className="text-xs text-slate-400 font-semibold uppercase tracking-wide">
                  Year
                </label>
                <input
                  id="ifc-year"
                  type="number"
                  value={ifcYearInput}
                  onChange={(e) => setIfcYearInput(parseInt(e.target.value) || 2026)}
                  className="bg-slate-950/60 border border-white/10 rounded-lg py-2.5 px-3.5 text-white text-sm focus:border-neon-purple focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="ifc-type" className="text-xs text-slate-400 font-semibold uppercase tracking-wide">
                  Date Type
                </label>
                <select
                  id="ifc-type"
                  value={ifcTypeInput}
                  onChange={(e) => setIfcTypeInput(e.target.value as IFCDateType)}
                  className="bg-slate-950/60 border border-white/10 rounded-lg py-2.5 px-3 text-white text-sm focus:border-neon-purple focus:outline-none cursor-pointer"
                >
                  <option value="standard">Standard Day</option>
                  <option value="leap_day">Leap Day (Intercalary)</option>
                  <option value="year_day">Year Day (Intercalary)</option>
                </select>
              </div>
            </div>

            {ifcTypeInput === 'standard' && (
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ifc-month" className="text-xs text-slate-400 font-semibold uppercase tracking-wide">
                    Month
                  </label>
                  <select
                    id="ifc-month"
                    value={ifcMonthInput}
                    onChange={(e) => setIfcMonthInput(parseInt(e.target.value))}
                    className="bg-slate-950/60 border border-white/10 rounded-lg py-2.5 px-3 text-white text-sm focus:border-neon-purple focus:outline-none cursor-pointer"
                  >
                    {IFC_MONTHS.map((m, idx) => (
                      <option key={m} value={idx}>{m}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="ifc-day" className="text-xs text-slate-400 font-semibold uppercase tracking-wide">
                    Day (1-28)
                  </label>
                  <input
                    id="ifc-day"
                    type="number"
                    min={1}
                    max={28}
                    value={ifcDayInput}
                    onChange={(e) => setIfcDayInput(Math.min(28, Math.max(1, parseInt(e.target.value) || 1)))}
                    className="bg-slate-950/60 border border-white/10 rounded-lg py-2.5 px-3.5 text-white text-sm focus:border-neon-purple focus:outline-none"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-2.5 bg-gradient-to-r from-neon-purple to-neon-pink text-white text-sm font-semibold rounded-lg shadow-lg hover:shadow-neon-purple/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              Convert to Gregorian
            </button>

            {f2gResult && (
              <div className="mt-2 p-4 bg-slate-950/40 border border-white/5 rounded-lg">
                <p className="text-xs text-neon-purple font-bold tracking-wider uppercase mb-1">Gregorian Equivalent</p>
                <p className="text-sm font-bold text-white">{f2gResult}</p>
              </div>
            )}
          </form>
        )}
      </div>

      {/* Calendar Settings */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-4">
          <Settings className="w-5 h-5 text-slate-400" />
          <h2 className="text-lg font-bold text-white tracking-wide">System Settings</h2>
        </div>

        <div className="flex flex-col gap-5">
          {/* Week Start Selector */}
          <div className="flex flex-col gap-2">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wide">Month 1st Weekday</span>
            <div className="grid grid-cols-2 gap-2 bg-slate-950/40 p-1 border border-white/5 rounded-lg">
              <button
                onClick={() => setWeekStart('Sunday')}
                className={`py-1.5 text-xs font-semibold rounded-md flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${
                  weekStart === 'Sunday'
                    ? 'bg-white/10 text-white border border-white/15'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {weekStart === 'Sunday' && <Check className="w-3.5 h-3.5 text-neon-cyan" />}
                Sunday (Standard)
              </button>
              <button
                onClick={() => setWeekStart('Monday')}
                className={`py-1.5 text-xs font-semibold rounded-md flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${
                  weekStart === 'Monday'
                    ? 'bg-white/10 text-white border border-white/15'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {weekStart === 'Monday' && <Check className="w-3.5 h-3.5 text-neon-cyan" />}
                Monday
              </button>
            </div>
            <div className="flex gap-1.5 mt-0.5">
              <Info className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
              <p className="text-[11px] text-slate-400 leading-normal">
                IFC standard fixes Sunday as the 1st of every month (Friday the 13th every month). Toggling to Monday shifts the weekday naming but preserves the 28-day structure.
              </p>
            </div>
          </div>

          {/* Database controls */}
          <div className="border-t border-white/5 pt-4">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wide block mb-2">Event Database</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={loadSampleEvents}
                className="py-2 px-3 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 bg-white/5 transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reset Samples
              </button>
              <button
                onClick={clearEvents}
                className="py-2 px-3 border border-red-950/60 hover:border-red-900 text-red-400 hover:text-red-300 hover:bg-red-950/20 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear All
              </button>
            </div>
            <p className="text-[10px] text-slate-500 mt-2 text-center">
              Active events in LocalStorage: <span className="font-bold text-slate-400">{events.length}</span>
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

import React from 'react';
import { useCalendar } from '../context/CalendarContext';
import { IFC_MONTHS, getWeekdays, isGregorianLeapYear } from '../utils/calendar';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export const YearGridOverview: React.FC = () => {
  const {
    currentYear,
    setYear,
    setMonth,
    setViewMode,
    todayIFC,
    getEventsForDay
  } = useCalendar();

  const isLeap = isGregorianLeapYear(currentYear);
  const weekdays = getWeekdays('Sunday'); // Mini layouts are Sunday-referenced for uniformity

  const handleMonthClick = (monthIdx: number) => {
    setMonth(monthIdx);
    setViewMode('month');
  };

  const handlePrevYear = () => setYear(currentYear - 1);
  const handleNextYear = () => setYear(currentYear + 1);

  // Check if today falls in a given day
  const isToday = (mIdx: number, dayNum: number) => {
    return (
      todayIFC.year === currentYear &&
      todayIFC.type === 'standard' &&
      todayIFC.month === mIdx &&
      todayIFC.day === dayNum
    );
  };

  const daysArray = Array.from({ length: 28 }, (_, i) => i + 1);

  return (
    <div className="flex-1 flex flex-col gap-6">
      {/* Year Selection Header */}
      <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-neon-purple cosmic-glow-slow" />
          <h2 className="text-lg font-bold text-white tracking-wide">Yearly Orbit</h2>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={handlePrevYear}
            className="p-2 hover:bg-white/10 text-slate-300 hover:text-white rounded-lg transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="text-center">
            <h1 className="text-2xl font-black text-white tracking-wide m-0">
              {currentYear}
            </h1>
            <span className="text-xs text-neon-cyan font-bold tracking-widest uppercase">
              13-Month Cotsworth Alignment
            </span>
          </div>

          <button
            onClick={handleNextYear}
            className="p-2 hover:bg-white/10 text-slate-300 hover:text-white rounded-lg transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="hidden sm:block text-right text-xs text-slate-400 bg-slate-950/40 py-1.5 px-3 rounded-lg border border-white/5 font-semibold">
          {isLeap ? 'Leap Year (366 Days)' : 'Common Year (365 Days)'}
        </div>
      </div>

      {/* Explanatory Info Alert */}
      <div className="glass-panel rounded-2xl p-6 bg-gradient-to-r from-neon-purple/5 to-neon-cyan/5 border-neon-indigo/20">
        <h3 className="text-sm font-bold text-neon-cyan uppercase tracking-wider mb-1 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4" />
          The Perfect Calendar Rule
        </h3>
        <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
          Notice the perfect symmetry below: **every single month is identical**. Month 1 (January) starts on Sunday the 1st and ends on Saturday the 28th. Sol (Month 7) is inserted exactly at the solar midpoint. Day 365 (Year Day) and Day 366 (Leap Day) sit outside the grid as intercalary holidays to keep alignment unchanged forever.
        </p>
      </div>

      {/* Months Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {IFC_MONTHS.map((monthName, mIdx) => {
          // Check if this month contains today's date
          const monthHasToday = todayIFC.year === currentYear && todayIFC.type === 'standard' && todayIFC.month === mIdx;
          // Count events in this month

          return (
            <div
              key={monthName}
              onClick={() => handleMonthClick(mIdx)}
              className={`glass-panel rounded-2xl p-4 flex flex-col gap-3 transition-all duration-300 hover:scale-[1.02] cursor-pointer group hover:border-white/15 ${
                monthHasToday 
                  ? 'border-neon-cyan/40 shadow-[0_0_15px_rgba(6,182,212,0.05)]' 
                  : 'border-white/5'
              }`}
            >
              {/* Card Header */}
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <h3 className="font-bold text-white group-hover:text-neon-cyan transition-colors">
                  {monthName}
                </h3>
                <span className="text-[10px] text-slate-500 font-bold bg-slate-950/60 py-0.5 px-2 rounded-full border border-white/5">
                  M-{mIdx + 1}
                </span>
              </div>

              {/* Mini Month Grid */}
              <div className="grid grid-cols-7 gap-1 text-[9px] text-center text-slate-500 font-medium">
                {weekdays.map(d => (
                  <div key={d} className="font-bold text-slate-600">
                    {d.slice(0, 1)}
                  </div>
                ))}

                {daysArray.map((dayNum) => {
                  const cellIsToday = isToday(mIdx, dayNum);
                  const dayEvents = getEventsForDay(currentYear, mIdx, dayNum, 'standard');

                  return (
                    <div
                      key={dayNum}
                      className={`aspect-square flex items-center justify-center rounded-md font-bold relative ${
                        cellIsToday
                          ? 'bg-neon-cyan text-slate-950 shadow-[0_0_8px_rgba(6,182,212,0.6)]'
                          : 'text-slate-400 bg-white/5 group-hover:bg-white/10 transition-colors'
                      }`}
                    >
                      {dayNum}
                      {dayEvents.length > 0 && !cellIsToday && (
                        <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-neon-purple" />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Intercalary Tags inside Year View */}
              {mIdx === 5 && isLeap && (
                <div className="text-[9px] font-bold text-neon-pink bg-neon-pink/10 border border-neon-pink/20 rounded py-0.5 text-center mt-1 uppercase tracking-wider">
                  + Leap Day (June 29)
                </div>
              )}
              {mIdx === 12 && (
                <div className="text-[9px] font-bold text-neon-purple bg-neon-purple/10 border border-neon-purple/20 rounded py-0.5 text-center mt-1 uppercase tracking-wider">
                  + Year Day (December 29)
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

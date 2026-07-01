import React from 'react';
import { useCalendar } from '../context/CalendarContext';
import { IFC_MONTHS, getWeekdays, isGregorianLeapYear } from '../utils/calendar';
import { ChevronLeft, ChevronRight, Grid, Calendar as CalendarIcon, Sparkles } from 'lucide-react';

export const MonthGrid: React.FC = () => {
  const {
    currentYear,
    currentMonth,
    weekStart,
    selectedDate,
    todayIFC,
    setViewMode,
    setMonth,
    setYear,
    getEventsForDay,
    setSelectedDate
  } = useCalendar();

  const isLeap = isGregorianLeapYear(currentYear);
  const weekdays = getWeekdays(weekStart);

  const monthName = IFC_MONTHS[currentMonth];

  // Navigate months
  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setMonth(12);
      setYear(currentYear - 1);
    } else {
      setMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 12) {
      setMonth(0);
      setYear(currentYear + 1);
    } else {
      setMonth(currentMonth + 1);
    }
  };

  // Check if a day is today
  const isToday = (dayNum: number, type: 'standard' | 'leap_day' | 'year_day' = 'standard') => {
    return (
      todayIFC.year === currentYear &&
      todayIFC.type === type &&
      (type !== 'standard' || todayIFC.month === currentMonth) &&
      (type !== 'standard' || todayIFC.day === dayNum)
    );
  };

  // Check if a day is selected
  const isSelected = (dayNum: number, type: 'standard' | 'leap_day' | 'year_day' = 'standard') => {
    if (!selectedDate) return false;
    return (
      selectedDate.year === currentYear &&
      selectedDate.type === type &&
      (type !== 'standard' || selectedDate.month === currentMonth) &&
      (type !== 'standard' || selectedDate.day === dayNum)
    );
  };

  const handleDayClick = (dayNum: number, type: 'standard' | 'leap_day' | 'year_day' = 'standard') => {
    const dayOfWeek = type === 'standard' 
      ? weekdays[(dayNum - 1) % 7] 
      : type === 'leap_day' ? 'Leap Day' : 'Year Day';
      
    setSelectedDate({
      year: currentYear,
      type,
      month: currentMonth,
      monthName: type === 'standard' ? monthName : `${monthName} (Intercalary)`,
      day: dayNum,
      dayOfWeek
    });
  };

  // Render cells for days 1 to 28
  const daysArray = Array.from({ length: 28 }, (_, i) => i + 1);

  // Intercalary status checks
  const showLeapDay = currentMonth === 5 && isLeap; // June is index 5
  const showYearDay = currentMonth === 12; // December is index 12

  return (
    <div className="flex-1 flex flex-col gap-6">
      {/* Month Navigation Header */}
      <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode('year')}
            className="p-2 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white rounded-lg flex items-center gap-1.5 text-sm bg-white/5 transition-all cursor-pointer"
            title="Year View"
          >
            <Grid className="w-4 h-4" />
            <span className="hidden sm:inline">Year Overview</span>
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={handlePrevMonth}
            className="p-2 hover:bg-white/10 text-slate-300 hover:text-white rounded-lg transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="text-center">
            <h1 className="text-2xl font-black text-white tracking-wide m-0 capitalize">
              {monthName}
            </h1>
            <span className="text-xs text-neon-purple font-bold tracking-widest uppercase">
              Month {currentMonth + 1} of 13 • {currentYear}
            </span>
          </div>

          <button
            onClick={handleNextMonth}
            className="p-2 hover:bg-white/10 text-slate-300 hover:text-white rounded-lg transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="w-[110px] hidden sm:block text-right">
          <span className="text-xs text-slate-400 font-semibold bg-slate-950/40 py-1.5 px-3 rounded-lg border border-white/5">
            28 Days Fixed
          </span>
        </div>
      </div>

      {/* The 4x7 Month Calendar Grid */}
      <div className="glass-panel rounded-2xl p-6 flex flex-col gap-4">
        {/* Weekdays Header */}
        <div className="grid grid-cols-7 gap-2 md:gap-4 text-center">
          {weekdays.map((day) => (
            <div
              key={day}
              className="text-xs md:text-sm font-bold uppercase tracking-wider text-slate-400 py-1"
            >
              {day.slice(0, 3)}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-2 md:gap-4">
          {daysArray.map((dayNum) => {
            const dayEvents = getEventsForDay(currentYear, currentMonth, dayNum, 'standard');
            const dayIsToday = isToday(dayNum);
            const dayIsSelected = isSelected(dayNum);

            return (
              <button
                key={dayNum}
                onClick={() => handleDayClick(dayNum)}
                className={`aspect-square md:aspect-auto md:h-28 rounded-xl p-2 flex flex-col justify-between items-start transition-all duration-300 relative border cursor-pointer group ${
                  dayIsSelected 
                    ? 'bg-gradient-to-b from-neon-purple/20 to-neon-indigo/30 border-neon-purple shadow-[0_0_15px_rgba(168,85,247,0.25)]' 
                    : dayIsToday
                      ? 'bg-slate-900/80 border-neon-cyan shadow-[0_0_15px_rgba(6,182,212,0.15)] text-neon-cyan'
                      : 'bg-slate-950/40 border-white/5 hover:border-white/15 text-slate-300 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                {/* Day Number */}
                <span className={`text-base md:text-lg font-bold ${
                  dayIsToday ? 'text-neon-cyan' : 'text-slate-200 group-hover:text-white'
                }`}>
                  {dayNum}
                </span>

                {/* Event list for larger screens / dots for smaller ones */}
                <div className="w-full mt-1 flex flex-col gap-1 overflow-hidden">
                  {/* Desktop View */}
                  <div className="hidden md:flex flex-col gap-1">
                    {dayEvents.slice(0, 2).map((ev) => (
                      <div
                        key={ev.id}
                        className={`text-[10px] font-medium py-0.5 px-2 rounded-md truncate bg-gradient-to-r ${ev.color} opacity-90`}
                      >
                        {ev.title}
                      </div>
                    ))}
                    {dayEvents.length > 2 && (
                      <span className="text-[9px] text-slate-400 font-bold pl-1">
                        +{dayEvents.length - 2} more
                      </span>
                    )}
                  </div>

                  {/* Mobile Dot Indicator */}
                  <div className="flex md:hidden gap-1 justify-center w-full mt-auto">
                    {dayEvents.map((ev) => (
                      <span
                        key={ev.id}
                        className="w-1.5 h-1.5 rounded-full bg-neon-purple block shrink-0"
                      />
                    ))}
                  </div>
                </div>

                {/* Friday 13th Easter Egg */}
                {dayNum === 13 && (
                  <span className="absolute bottom-1 right-2 text-[8px] text-pink-500 font-bold uppercase tracking-widest opacity-40 group-hover:opacity-85 transition-opacity">
                    F13
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Special Intercalary Days (Leap Day or Year Day) */}
      {(showLeapDay || showYearDay) && (
        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-neon-pink/10 to-neon-purple/10 blur-3xl group-hover:scale-125 transition-transform duration-700" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-3 bg-neon-pink/15 rounded-xl border border-neon-pink/20 text-neon-pink">
                <Sparkles className="w-6 h-6 cosmic-glow-slow" />
              </div>
              <div>
                <h3 className="text-lg font-black text-white tracking-wide">
                  {showLeapDay ? 'Intercalary Leap Day' : 'Intercalary Year Day'}
                </h3>
                <p className="text-sm text-slate-400 mt-1 max-w-xl">
                  {showLeapDay 
                    ? 'Occurs every 4 years after June 28th. Placed outside the 7-day week cycle to preserve perfect calendar alignment.' 
                    : 'The 365th day of the year, inserted after December 28th. A worldwide holiday outside the standard weekly cycle.'}
                </p>
              </div>
            </div>

            <button
              onClick={() => handleDayClick(29, showLeapDay ? 'leap_day' : 'year_day')}
              className={`py-3 px-6 rounded-xl font-bold border transition-all duration-300 flex items-center gap-2 cursor-pointer shrink-0 ${
                isSelected(29, showLeapDay ? 'leap_day' : 'year_day')
                  ? 'bg-neon-pink text-white border-neon-pink shadow-lg shadow-neon-pink/30'
                  : isToday(29, showLeapDay ? 'leap_day' : 'year_day')
                    ? 'bg-slate-900/60 border-neon-cyan text-neon-cyan shadow-lg shadow-neon-cyan/20'
                    : 'bg-white/5 border-white/10 hover:border-neon-pink/40 text-slate-300 hover:text-white'
              }`}
            >
              <CalendarIcon className="w-4 h-4" />
              Inspect & Schedule
              {getEventsForDay(currentYear, currentMonth, 29, showLeapDay ? 'leap_day' : 'year_day').length > 0 && (
                <span className="w-2.5 h-2.5 rounded-full bg-neon-pink border border-slate-900 animate-pulse" />
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

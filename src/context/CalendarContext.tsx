import React, { createContext, useContext, useState, useEffect } from 'react';
import { convertGregorianToIFC } from '../utils/calendar';
import type { IFCDate, IFCDateType } from '../utils/calendar';

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  type: 'once' | 'monthly' | 'yearly';
  ifcYear?: number;
  ifcMonth?: number; // 0 to 12
  ifcDay?: number; // 1 to 28, or 29 for leap/year day
  ifcDateType: IFCDateType;
  color: string;
}

interface CalendarContextType {
  currentYear: number;
  currentMonth: number; // 0 to 12
  weekStart: 'Sunday' | 'Monday';
  viewMode: 'month' | 'year';
  selectedDate: IFCDate | null;
  todayIFC: IFCDate;
  events: CalendarEvent[];
  setYear: (year: number) => void;
  setMonth: (month: number) => void;
  setWeekStart: (start: 'Sunday' | 'Monday') => void;
  setViewMode: (mode: 'month' | 'year') => void;
  setSelectedDate: (date: IFCDate | null) => void;
  addEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  deleteEvent: (id: string) => void;
  getEventsForDay: (year: number, month: number, day: number, type: IFCDateType) => CalendarEvent[];
  loadSampleEvents: () => void;
  clearEvents: () => void;
}

const CalendarContext = createContext<CalendarContextType | undefined>(undefined);

const SAMPLE_EVENTS: CalendarEvent[] = [
  {
    id: 'sample-1',
    title: 'Year Day Celebration',
    description: 'Global holiday celebrating the completion of another solar year. Sits outside standard weeks.',
    type: 'yearly',
    ifcMonth: 12,
    ifcDay: 29,
    ifcDateType: 'year_day',
    color: 'from-pink-500 to-rose-500 text-white shadow-pink-500/20'
  },
  {
    id: 'sample-2',
    title: 'Mid-Year Leap Festival',
    description: 'Intercalary day appearing only on leap years after June 28. A global day off!',
    type: 'yearly',
    ifcMonth: 5,
    ifcDay: 29,
    ifcDateType: 'leap_day',
    color: 'from-cyan-500 to-blue-500 text-white shadow-cyan-500/20'
  },
  {
    id: 'sample-3',
    title: 'Monthly Sync Meeting',
    description: 'Standard team sync. In the IFC, the 18th is ALWAYS the third Wednesday. Scheduled once, aligns forever!',
    type: 'monthly',
    ifcDay: 18,
    ifcDateType: 'standard',
    color: 'from-purple-500 to-indigo-500 text-white shadow-purple-500/20'
  },
  {
    id: 'sample-4',
    title: 'Friday the 13th Club',
    description: 'A fun monthly club. Friday the 13th happens every single month in the Cotsworth calendar!',
    type: 'monthly',
    ifcDay: 13,
    ifcDateType: 'standard',
    color: 'from-amber-500 to-orange-500 text-white shadow-amber-500/20'
  },
  {
    id: 'sample-5',
    title: 'Project Kickoff',
    description: 'One-time initial planning meeting.',
    type: 'once',
    ifcYear: 2026,
    ifcMonth: 6, // Sol
    ifcDay: 1,
    ifcDateType: 'standard',
    color: 'from-emerald-500 to-teal-500 text-white shadow-emerald-500/20'
  }
];

export const CalendarProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [todayIFC, setTodayIFC] = useState<IFCDate>(() => convertGregorianToIFC(new Date(), 'Sunday'));
  const [currentYear, setCurrentYearState] = useState<number>(todayIFC.year);
  const [currentMonth, setCurrentMonthState] = useState<number>(todayIFC.month);
  const [weekStart, setWeekStartInternal] = useState<'Sunday' | 'Monday'>(() => {
    const saved = localStorage.getItem('ifc_week_start');
    return (saved === 'Monday' || saved === 'Sunday') ? saved : 'Sunday';
  });
  const [viewMode, setViewMode] = useState<'month' | 'year'>('month');
  const [selectedDate, setSelectedDate] = useState<IFCDate | null>(null);
  const [events, setEvents] = useState<CalendarEvent[]>([]);

  // Load events
  useEffect(() => {
    const savedEvents = localStorage.getItem('ifc_events');
    if (savedEvents) {
      try {
        setEvents(JSON.parse(savedEvents));
      } catch (e) {
        console.error('Failed to parse events, resetting to samples');
        localStorage.setItem('ifc_events', JSON.stringify(SAMPLE_EVENTS));
        setEvents(SAMPLE_EVENTS);
      }
    } else {
      localStorage.setItem('ifc_events', JSON.stringify(SAMPLE_EVENTS));
      setEvents(SAMPLE_EVENTS);
    }
  }, []);

  // Update today's date and keep context updated if weekStart changes
  useEffect(() => {
    const today = new Date();
    const ifcToday = convertGregorianToIFC(today, weekStart);
    setTodayIFC(ifcToday);
  }, [weekStart]);

  const setYear = (year: number) => setCurrentYearState(year);
  const setMonth = (month: number) => {
    if (month >= 0 && month <= 12) {
      setCurrentMonthState(month);
    }
  };

  const setWeekStart = (start: 'Sunday' | 'Monday') => {
    setWeekStartInternal(start);
    localStorage.setItem('ifc_week_start', start);
  };

  const addEvent = (newEventData: Omit<CalendarEvent, 'id'>) => {
    const newEvent: CalendarEvent = {
      ...newEventData,
      id: `event-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    };
    const updated = [...events, newEvent];
    setEvents(updated);
    localStorage.setItem('ifc_events', JSON.stringify(updated));
  };

  const deleteEvent = (id: string) => {
    const updated = events.filter(e => e.id !== id);
    setEvents(updated);
    localStorage.setItem('ifc_events', JSON.stringify(updated));
  };

  const getEventsForDay = (year: number, month: number, day: number, type: IFCDateType): CalendarEvent[] => {
    return events.filter(event => {
      if (event.type === 'once') {
        return event.ifcYear === year && event.ifcMonth === month && event.ifcDay === day && event.ifcDateType === type;
      } else if (event.type === 'monthly') {
        if (type === 'standard') {
          return event.ifcDay === day && event.ifcDateType === 'standard';
        } else {
          return event.ifcDateType === type;
        }
      } else if (event.type === 'yearly') {
        return event.ifcMonth === month && event.ifcDay === day && event.ifcDateType === type;
      }
      return false;
    });
  };

  const loadSampleEvents = () => {
    setEvents(SAMPLE_EVENTS);
    localStorage.setItem('ifc_events', JSON.stringify(SAMPLE_EVENTS));
  };

  const clearEvents = () => {
    setEvents([]);
    localStorage.setItem('ifc_events', JSON.stringify([]));
  };

  return (
    <CalendarContext.Provider
      value={{
        currentYear,
        currentMonth,
        weekStart,
        viewMode,
        selectedDate,
        todayIFC,
        events,
        setYear,
        setMonth,
        setWeekStart,
        setViewMode,
        setSelectedDate,
        addEvent,
        deleteEvent,
        getEventsForDay,
        loadSampleEvents,
        clearEvents
      }}
    >
      {children}
    </CalendarContext.Provider>
  );
};

export const useCalendar = () => {
  const context = useContext(CalendarContext);
  if (context === undefined) {
    throw new Error('useCalendar must be used within a CalendarProvider');
  }
  return context;
};

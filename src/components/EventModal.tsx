import React, { useState } from 'react';
import { useCalendar } from '../context/CalendarContext';
import { X, Calendar as CalendarIcon, Sparkles, Trash2, Clock, Info } from 'lucide-react';

export const EventModal: React.FC = () => {
  const { selectedDate, setSelectedDate, getEventsForDay, addEvent, deleteEvent } = useCalendar();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'once' | 'monthly' | 'yearly'>('once');
  const [color, setColor] = useState('from-purple-500 to-indigo-500 text-white shadow-purple-500/20');

  if (!selectedDate) return null;

  const dayEvents = getEventsForDay(
    selectedDate.year,
    selectedDate.month,
    selectedDate.day,
    selectedDate.type
  );

  const colors = [
    { name: 'Cosmic Purple', class: 'from-purple-500 to-indigo-500 text-white shadow-purple-500/20' },
    { name: 'Nebula Cyan', class: 'from-cyan-500 to-blue-500 text-white shadow-cyan-500/20' },
    { name: 'Aurora Emerald', class: 'from-emerald-500 to-teal-500 text-white shadow-emerald-500/20' },
    { name: 'Nova Amber', class: 'from-amber-500 to-orange-500 text-white shadow-amber-500/20' },
    { name: 'Supernova Pink', class: 'from-pink-500 to-rose-500 text-white shadow-pink-500/20' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addEvent({
      title,
      description,
      type,
      ifcYear: type === 'once' ? selectedDate.year : undefined,
      ifcMonth: type === 'monthly' ? undefined : selectedDate.month,
      ifcDay: selectedDate.day,
      ifcDateType: selectedDate.type,
      color
    });

    // Reset Form
    setTitle('');
    setDescription('');
    setType('once');
  };

  const handleClose = () => {
    setSelectedDate(null);
    setTitle('');
    setDescription('');
    setType('once');
  };

  // Determine weekday message for recurring events
  const getRecurrenceMessage = () => {
    if (selectedDate.type !== 'standard') {
      return "This is an intercalary day. Repeating events will align with this specific holiday yearly.";
    }
    
    if (type === 'monthly') {
      return `IFC Advantage: Day ${selectedDate.day} is ALWAYS a ${selectedDate.dayOfWeek}. Scheduling this monthly means it will fall on the exact same date and weekday forever!`;
    }
    if (type === 'yearly') {
      return `IFC Advantage: ${selectedDate.monthName} ${selectedDate.day} is ALWAYS a ${selectedDate.dayOfWeek}. This event repeats on the exact same day of year forever.`;
    }
    return '';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      {/* Modal Card */}
      <div 
        className="w-full max-w-2xl bg-cosmic-dark/95 border border-white/10 rounded-2xl shadow-[0_0_50px_rgba(168,85,247,0.2)] overflow-hidden flex flex-col max-h-[90vh] glass-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5 bg-white/5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-neon-purple/10 rounded-lg text-neon-purple border border-neon-purple/20">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white tracking-wide leading-tight">
                {selectedDate.type === 'standard' 
                  ? `${selectedDate.monthName} ${selectedDate.day}` 
                  : selectedDate.dayOfWeek}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {selectedDate.type === 'standard' 
                  ? `${selectedDate.dayOfWeek} • Fixed Orbit ${selectedDate.year}` 
                  : `Intercalary Alignment Day • ${selectedDate.year}`}
              </p>
            </div>
          </div>
          <button 
            onClick={handleClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Left: Events List */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wide flex items-center gap-2">
              <Clock className="w-4 h-4 text-neon-cyan" />
              Scheduled Events ({dayEvents.length})
            </h3>
            
            {dayEvents.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center border border-dashed border-white/10 rounded-xl p-8 text-center bg-slate-950/20">
                <CalendarIcon className="w-10 h-10 text-slate-600 mb-2" />
                <p className="text-xs text-slate-400 font-semibold">No events scheduled</p>
                <p className="text-[10px] text-slate-500 mt-1">Add an event on the right to get started.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3 max-h-[350px] overflow-y-auto pr-1">
                {dayEvents.map((ev) => (
                  <div 
                    key={ev.id}
                    className={`p-3 bg-gradient-to-r ${ev.color} rounded-xl border border-white/5 shadow-md flex flex-col gap-1 relative group`}
                  >
                    <div className="flex justify-between items-start pr-6">
                      <span className="font-bold text-sm leading-tight">{ev.title}</span>
                      <button
                        onClick={() => deleteEvent(ev.id)}
                        className="absolute top-2 right-2 text-white/60 hover:text-white p-1 hover:bg-black/15 rounded transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
                        title="Delete Event"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {ev.description && (
                      <p className="text-[11px] opacity-80 leading-normal">{ev.description}</p>
                    )}
                    <span className="text-[9px] font-bold uppercase tracking-wider bg-black/20 self-start px-2 py-0.5 rounded-full mt-1">
                      {ev.type === 'once' ? 'Once' : ev.type === 'monthly' ? 'Monthly' : 'Yearly'}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Add Event Form */}
          <div className="flex flex-col gap-4 border-t md:border-t-0 md:border-l border-white/5 pt-6 md:pt-0 md:pl-6">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wide flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-neon-pink" />
              Schedule Event
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-semibold uppercase tracking-wide">Event Title</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g., Sprint Planning"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="bg-slate-950/60 border border-white/10 rounded-lg py-2 px-3 text-white text-sm focus:border-neon-purple focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-semibold uppercase tracking-wide">Description (Optional)</label>
                <textarea 
                  placeholder="Details..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={2}
                  className="bg-slate-950/60 border border-white/10 rounded-lg py-2 px-3 text-white text-sm focus:border-neon-purple focus:outline-none resize-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-semibold uppercase tracking-wide">Frequency</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="bg-slate-950/60 border border-white/10 rounded-lg py-2 px-3 text-white text-sm focus:border-neon-purple focus:outline-none cursor-pointer"
                >
                  <option value="once">Once (This Date Only)</option>
                  <option value="monthly">Monthly Recurring (Day {selectedDate.day})</option>
                  <option value="yearly">Yearly Recurring (Same Month/Day)</option>
                </select>
              </div>

              {/* Theme Picker */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-semibold uppercase tracking-wide">Visual Theme</label>
                <div className="flex gap-2">
                  {colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setColor(c.class)}
                      className={`w-6 h-6 rounded-full bg-gradient-to-r ${c.class.split(' ').slice(0,2).join(' ')} border transition-all cursor-pointer ${
                        color === c.class ? 'border-white scale-110 shadow-lg' : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>

              {/* IFC advantage info */}
              {type !== 'once' && (
                <div className="flex gap-1.5 bg-neon-purple/10 border border-neon-purple/20 p-3 rounded-lg text-xs">
                  <Info className="w-4 h-4 text-neon-purple shrink-0 mt-0.5" />
                  <p className="text-slate-300 leading-normal font-medium">
                    {getRecurrenceMessage()}
                  </p>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-neon-purple to-neon-pink text-white text-sm font-semibold rounded-lg shadow-lg hover:shadow-neon-purple/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                Create Event
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Calendar as CalendarIcon, CheckCircle, User, Mail, ArrowRight } from 'lucide-react';

interface BookingCalendarProps {
  className?: string;
}

export const BookingCalendar: React.FC<BookingCalendarProps> = ({ className = '' }) => {
  const [step, setStep] = useState<'date' | 'time' | 'form' | 'success'>('date');
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Mock data for the calendar
  const daysInMonth = 31;
  const currentMonth = "October 2026";
  const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  const timeSlots = ['09:00 AM', '10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM', '04:30 PM'];

  const handleDateClick = (day: number) => {
    setSelectedDate(day);
    setStep('time');
  };

  const handleTimeClick = (time: string) => {
    setSelectedTime(time);
    setStep('form');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setStep('success');
    }, 1500);
  };

  const reset = () => {
    setStep('date');
    setSelectedDate(null);
    setSelectedTime(null);
  };

  return (
    <div className={`bg-brand-panel/50 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 flex flex-col h-full min-h-[500px] ${className}`}>
      {/* Header */}
      <div className="bg-black/20 p-4 border-b border-white/5 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
           <div className={`w-2 h-2 rounded-full transition-colors duration-500 ${step === 'success' ? 'bg-green-500' : 'bg-brand-cyan animate-pulse'}`} />
           <span className="font-mono text-xs uppercase tracking-wider text-gray-400">
             {step === 'success' ? 'Confirmed' : 'Booking System V1.2'}
           </span>
        </div>
        {step !== 'date' && step !== 'success' && (
          <button onClick={() => setStep(step === 'form' ? 'time' : 'date')} className="text-xs text-gray-400 hover:text-white transition-colors px-3 py-1 rounded bg-white/5 hover:bg-white/10">
            Back
          </button>
        )}
      </div>

      <div className="p-6 md:p-8 flex-grow flex flex-col relative overflow-hidden">
        {step === 'date' && (
          <div className="animate-fade-in w-full">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2 font-display">
              <CalendarIcon className="w-5 h-5 text-brand-cyan" /> Select Date
            </h3>
            <div className="flex justify-between items-center mb-6 px-2">
              <button className="p-2 hover:bg-white/5 rounded-full transition-colors"><ChevronLeft className="w-5 h-5 text-gray-400" /></button>
              <span className="font-display font-bold text-lg text-white">{currentMonth}</span>
              <button className="p-2 hover:bg-white/5 rounded-full transition-colors"><ChevronRight className="w-5 h-5 text-gray-400" /></button>
            </div>
            <div className="grid grid-cols-7 gap-1 md:gap-2 mb-2 text-center">
              {weekDays.map(d => <div key={d} className="text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-wider py-2">{d}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-1 md:gap-2">
              {Array.from({ length: 4 }).map((_, i) => <div key={`empty-${i}`} />)}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                // Highlight a "today" for realism, say Oct 12th
                const isToday = day === 12; 
                return (
                  <button
                    key={day}
                    onClick={() => handleDateClick(day)}
                    className={`
                      aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-all duration-300 relative group
                      ${isToday 
                        ? 'bg-brand-cyan text-black font-bold shadow-[0_0_15px_rgba(0,212,255,0.4)]' 
                        : 'hover:bg-white/10 text-gray-300 hover:text-white border border-transparent hover:border-white/10'
                      }
                    `}
                  >
                    {day}
                    {isToday && <span className="absolute -bottom-1 w-1 h-1 bg-white rounded-full"></span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 'time' && (
          <div className="animate-fade-in flex flex-col h-full w-full">
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2 font-display">
              <Clock className="w-5 h-5 text-brand-cyan" /> Select Time
            </h3>
            <p className="text-gray-400 text-sm mb-8">Available slots for October {selectedDate}, 2026</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {timeSlots.map(time => (
                <button
                  key={time}
                  onClick={() => handleTimeClick(time)}
                  className="py-4 px-4 rounded-xl border border-white/10 bg-white/5 hover:border-brand-cyan/50 hover:bg-brand-cyan/10 transition-all text-sm font-mono text-gray-300 hover:text-white flex items-center justify-between group"
                >
                  <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-brand-cyan"></div>{time}</span>
                  <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all transform -translate-x-2 group-hover:translate-x-0 text-brand-cyan" />
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 'form' && (
          <form onSubmit={handleSubmit} className="animate-fade-in w-full h-full flex flex-col">
             <h3 className="text-xl font-bold text-white mb-6 font-display">Finalize Details</h3>
             <div className="bg-gradient-to-r from-brand-cyan/10 to-transparent p-4 rounded-lg mb-8 border border-brand-cyan/20">
               <div className="flex items-center gap-3 text-sm text-gray-200 mb-2">
                 <CalendarIcon className="w-4 h-4 text-brand-cyan" /> <span className="font-bold">Oct {selectedDate}, 2026</span>
               </div>
               <div className="flex items-center gap-3 text-sm text-gray-200">
                 <Clock className="w-4 h-4 text-brand-cyan" /> <span className="font-bold">{selectedTime} (30 min)</span>
               </div>
             </div>
             
             <div className="space-y-6 mb-8">
               <div className="relative group">
                 <User className="absolute left-4 top-3.5 w-5 h-5 text-gray-500 group-focus-within:text-brand-cyan transition-colors" />
                 <input 
                    required 
                    type="text" 
                    placeholder="Full Name" 
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white focus:border-brand-cyan/50 focus:bg-black/60 outline-none transition-all placeholder:text-gray-600"
                 />
               </div>
               <div className="relative group">
                 <Mail className="absolute left-4 top-3.5 w-5 h-5 text-gray-500 group-focus-within:text-brand-cyan transition-colors" />
                 <input 
                    required 
                    type="email" 
                    placeholder="Work Email" 
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white focus:border-brand-cyan/50 focus:bg-black/60 outline-none transition-all placeholder:text-gray-600"
                 />
               </div>
             </div>
             
             <button 
                type="submit" 
                disabled={loading}
                className="mt-auto w-full py-4 rounded-xl bg-gradient-to-r from-brand-cyan to-brand-deep text-white font-bold font-display hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,212,255,0.3)] disabled:opacity-50 disabled:cursor-not-allowed group"
             >
                {loading ? (
                  <span className="animate-pulse">Processing Request...</span>
                ) : (
                  <>Confirm Meeting <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
                )}
             </button>
          </form>
        )}

        {step === 'success' && (
          <div className="animate-fade-in flex flex-col items-center justify-center h-full text-center py-8">
            <div className="w-20 h-20 rounded-full bg-green-500/10 text-green-500 border border-green-500/20 flex items-center justify-center mb-6 animate-float">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4 font-display">Booking Confirmed</h3>
            <p className="text-gray-400 mb-8 max-w-xs mx-auto leading-relaxed">
              A calendar invitation has been sent to your email. Our systems are prepping for your arrival.
            </p>
            <button 
              onClick={reset}
              className="px-6 py-2 rounded-lg bg-white/5 border border-white/10 text-brand-cyan hover:bg-white/10 hover:text-white text-sm font-medium transition-colors"
            >
              Book Another Call
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
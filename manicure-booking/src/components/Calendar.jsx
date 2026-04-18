import { useState } from 'react';
import { format, addDays, startOfWeek, isSameDay } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

const Calendar = () => {
  const [weekStart, setWeekStart] = useState(startOfWeek(new Date(), { weekStartsOn: 1 }));
  const { selectedDate, setSelectedDate } = useBooking();

  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const goToPreviousWeek = () => {
    setWeekStart(addDays(weekStart, -7));
  };

  const goToNextWeek = () => {
    setWeekStart(addDays(weekStart, 7));
  };

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold">Select Date</h3>
        <div className="flex space-x-2">
          <button onClick={goToPreviousWeek} className="p-2 hover:bg-gray-100 rounded-lg">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={goToNextWeek} className="p-2 hover:bg-gray-100 rounded-lg">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map((day) => {
          const isSelected = selectedDate && isSameDay(day, selectedDate);
          const isPast = day < new Date().setHours(0, 0, 0, 0);

          return (
            <button
              key={day.toISOString()}
              onClick={() => !isPast && setSelectedDate(day)}
              disabled={isPast}
              className={`
                p-3 rounded-lg text-center transition-colors
                ${isSelected ? 'bg-primary text-white' : 'bg-gray-50 hover:bg-gray-100'}
                ${isPast ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              <div className="text-xs font-medium">{format(day, 'EEE')}</div>
              <div className="text-lg font-bold">{format(day, 'd')}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default Calendar;

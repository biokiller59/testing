import { useBooking } from '../context/BookingContext';

const TIME_SLOTS = [
  '09:00', '10:00', '11:00', '12:00',
  '13:00', '14:00', '15:00', '16:00',
  '17:00', '18:00'
];

const TimeSlots = () => {
  const { selectedTime, setSelectedTime } = useBooking();

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-4">Select Time</h3>
      <div className="grid grid-cols-3 gap-3">
        {TIME_SLOTS.map((time) => {
          const isSelected = selectedTime === time;

          return (
            <button
              key={time}
              onClick={() => setSelectedTime(time)}
              className={`
                py-3 px-4 rounded-lg font-medium transition-colors
                ${isSelected
                  ? 'bg-primary text-white'
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-900'
                }
              `}
            >
              {time}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TimeSlots;

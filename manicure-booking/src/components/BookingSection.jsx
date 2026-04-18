import { useState } from 'react';
import { useBooking } from '../context/BookingContext';
import Calendar from './Calendar';
import TimeSlots from './TimeSlots';
import BookingForm from './BookingForm';
import { CheckCircle } from 'lucide-react';

const BookingSection = () => {
  const { selectedService, selectedDate, selectedTime, resetBooking } = useBooking();
  const [bookingComplete, setBookingComplete] = useState(false);

  const handleBookingComplete = () => {
    setBookingComplete(true);
    setTimeout(() => {
      setBookingComplete(false);
      resetBooking();
    }, 5000);
  };

  if (bookingComplete) {
    return (
      <section id="booking" className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="card text-center">
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h3>
            <p className="text-gray-600">We'll send you a confirmation email shortly.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Book Your Appointment</h2>
          <p className="text-xl text-gray-600">Select service, date, and time</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-8">
            {selectedService && (
              <div className="card">
                <h3 className="text-lg font-semibold mb-2">Selected Service</h3>
                <p className="text-gray-900 font-medium">{selectedService.name}</p>
                <p className="text-sm text-gray-600">{selectedService.duration} min - ${selectedService.price}</p>
              </div>
            )}

            <Calendar />

            {selectedDate && <TimeSlots />}
          </div>

          <div>
            {selectedService && selectedDate && selectedTime && (
              <BookingForm onComplete={handleBookingComplete} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;

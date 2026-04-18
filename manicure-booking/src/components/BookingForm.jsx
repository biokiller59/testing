import { useState } from 'react';
import { format } from 'date-fns';
import { useBooking } from '../context/BookingContext';

const BookingForm = ({ onComplete }) => {
  const { selectedService, selectedDate, selectedTime, addBooking } = useBooking();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addBooking({
      ...formData,
      service: selectedService.name,
      date: format(selectedDate, 'yyyy-MM-dd'),
      time: selectedTime,
      price: selectedService.price
    });

    onComplete();
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold mb-6">Your Information</h3>

      <div className="mb-6 p-4 bg-pink-50 rounded-lg">
        <p className="text-sm text-gray-600 mb-1">Booking Summary</p>
        <p className="font-semibold">{selectedService.name}</p>
        <p className="text-sm text-gray-600">
          {format(selectedDate, 'EEEE, MMMM d, yyyy')} at {selectedTime}
        </p>
        <p className="text-lg font-bold text-primary mt-2">${selectedService.price}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Jane Smith"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email *
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="jane@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="+1 (555) 123-4567"
          />
        </div>

        <button type="submit" className="w-full btn-primary">
          Confirm Booking
        </button>
      </form>
    </div>
  );
};

export default BookingForm;

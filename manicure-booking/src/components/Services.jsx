import { Sparkles, Clock, Heart } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

const SERVICES = [
  {
    id: 1,
    name: 'Classic Manicure',
    price: 25,
    duration: 45,
    description: 'Traditional nail care with polish application',
    icon: Sparkles
  },
  {
    id: 2,
    name: 'Gel Manicure',
    price: 40,
    duration: 60,
    description: 'Long-lasting gel polish with UV curing',
    icon: Heart
  },
  {
    id: 3,
    name: 'Spa Manicure',
    price: 50,
    duration: 75,
    description: 'Luxury treatment with massage and premium products',
    icon: Sparkles
  },
  {
    id: 4,
    name: 'Nail Art',
    price: 60,
    duration: 90,
    description: 'Custom designs and creative nail art',
    icon: Heart
  }
];

const Services = () => {
  const { setSelectedService } = useBooking();

  const handleSelectService = (service) => {
    setSelectedService(service);
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600">Choose the perfect treatment for you</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.id} className="card hover:shadow-xl transition-shadow duration-300">
                <Icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <Clock className="w-4 h-4 mr-1" />
                  <span>{service.duration} min</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-primary">${service.price}</span>
                  <button
                    onClick={() => handleSelectService(service)}
                    className="btn-primary py-2 px-4 text-sm"
                  >
                    Select
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;

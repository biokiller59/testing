const Hero = () => {
  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Beautiful Nails,
            <span className="text-primary"> Perfect Style</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Professional manicure services with convenient online booking.
            Choose your service, pick your time, and let us take care of the rest.
          </p>
          <button onClick={scrollToBooking} className="btn-primary text-lg">
            Book Your Appointment
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

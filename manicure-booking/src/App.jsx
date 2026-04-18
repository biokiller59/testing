import { useState } from 'react';
import { BookingProvider } from './context/BookingContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import BookingSection from './components/BookingSection';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App = () => {
  return (
    <BookingProvider>
      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          <Services />
          <BookingSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </BookingProvider>
  );
};

export default App;

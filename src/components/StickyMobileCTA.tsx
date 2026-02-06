const StickyMobileCTA = () => {
  const scrollToBooking = () => {
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="sticky-cta-mobile">
      <button 
        onClick={scrollToBooking}
        className="btn-cta w-full text-center"
      >
        Book a Test Ride
      </button>
    </div>
  );
};

export default StickyMobileCTA;

import { Link } from "react-router-dom";
import "./HomePage.css"; // keep your custom gradient/animations

const HomePage = () => {
  return (
    <div className="min-h-screen animated-gradient flex items-center justify-center p-6">
      <div className="max-w-5xl mx-auto text-center text-white">
        {/* Hero Section */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg mb-6">
            Welcome to Event Registration System
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto mb-10 opacity-90">
            Discover amazing events, workshops, and learning opportunities. 
            Register easily and stay connected with your community.
          </p>

          {/* CTA Button */}
          <Link
            to="/user/events"
            className="inline-block gradient-btn px-10 py-4 rounded-full text-lg font-semibold shadow-lg transform hover:scale-105 transition duration-300"
          >
            🚀 View Events
          </Link>
        </div>

        {/* Features Section with Gradient Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="p-6 rounded-2xl shadow-xl bg-gradient-to-tr from-pink-500 via-rose-400 to-orange-400 text-white hover:scale-105 transform transition duration-300">
            <div className="icon-box bg-white/20 text-white mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Easy Registration</h3>
            <p className="opacity-90">
              Quick and simple registration process for all events. Just fill out a few details and you're set!
            </p>
          </div>

          <div className="p-6 rounded-2xl shadow-xl bg-gradient-to-tr from-orange-500 via-yellow-400 to-pink-400 text-white hover:scale-105 transform transition duration-300">
            <div className="icon-box bg-white/20 text-white mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Community Events</h3>
            <p className="opacity-90">
              Join workshops, seminars, and networking events designed to help you grow and learn.
            </p>
          </div>

          <div className="p-6 rounded-2xl shadow-xl bg-gradient-to-tr from-teal-500 via-cyan-400 to-blue-500 text-white hover:scale-105 transform transition duration-300">
            <div className="icon-box bg-white/20 text-white mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Secure & Reliable</h3>
            <p className="opacity-90">
              Your registration data is safely stored and managed with industry-standard security practices.
            </p>
          </div>
        </div>

        {/* Call to Action Section */}
        <div className="glass-box p-10 rounded-2xl shadow-xl max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-gray-100 mb-6">
            Browse our upcoming events and find the perfect opportunity for you.
          </p>
          <Link
            to="/events"
            className="inline-block gradient-btn px-8 py-3 rounded-full font-semibold shadow-md hover:scale-105 transition"
          >
            🌟 Explore Events
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

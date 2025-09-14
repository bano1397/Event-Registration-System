import { useLocation, Link } from 'react-router-dom';
import { useEffect } from 'react';

const SuccessPage = () => {
  const location = useLocation();
  const eventTitle = location.state?.eventTitle || 'the event';

  useEffect(() => {
    // Scroll to top when page loads
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="max-w-2xl mx-auto text-center">
      {/* Success Icon */}
      <div className="mb-8">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Registration Successful! 🎉
        </h1>
        
        <p className="text-lg text-gray-600 mb-8">
          Thank you for registering for <span className="font-semibold text-gray-900">{eventTitle}</span>. 
          We're excited to have you join us!
        </p>
      </div>

      {/* Success Details */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
        <div className="space-y-4">
          <div className="flex items-center justify-center text-green-800">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span className="font-medium">Confirmation email sent</span>
          </div>
          
          <div className="flex items-center justify-center text-green-800">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <span className="font-medium">Registration details saved</span>
          </div>
          
          <div className="flex items-center justify-center text-green-800">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium">Event reminder will be sent</span>
          </div>
        </div>
      </div>

      {/* What's Next Section */}
      <div className="bg-gray-50 rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          What's Next?
        </h2>
        
        <div className="space-y-3 text-left">
          <div className="flex items-start">
            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
              <span className="text-blue-600 font-semibold text-sm">1</span>
            </div>
            <p className="text-gray-700">
              Check your email for the confirmation message with event details and joining instructions.
            </p>
          </div>
          
          <div className="flex items-start">
            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
              <span className="text-blue-600 font-semibold text-sm">2</span>
            </div>
            <p className="text-gray-700">
              Add the event to your calendar so you don't miss it.
            </p>
          </div>
          
          <div className="flex items-start">
            <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
              <span className="text-blue-600 font-semibold text-sm">3</span>
            </div>
            <p className="text-gray-700">
              We'll send you a reminder 24 hours before the event starts.
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/events"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Browse More Events
          </Link>
          
          <Link
            to="/"
            className="inline-block bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
          >
            Back to Home
          </Link>
        </div>
        
        <div className="pt-4">
          <p className="text-sm text-gray-500">
            Need help? Contact us at{' '}
            <a href="mailto:info@eventregistration.com" className="text-blue-600 hover:text-blue-800">
              info@eventregistration.com
            </a>
          </p>
        </div>
      </div>

      {/* Celebration Animation */}
      <div className="mt-12 text-4xl">
        <span className="inline-block animate-bounce">🎊</span>
        <span className="inline-block animate-bounce" style={{ animationDelay: '0.1s' }}>🎉</span>
        <span className="inline-block animate-bounce" style={{ animationDelay: '0.2s' }}>✨</span>
        <span className="inline-block animate-bounce" style={{ animationDelay: '0.3s' }}>🎊</span>
        <span className="inline-block animate-bounce" style={{ animationDelay: '0.4s' }}>🎉</span>
      </div>
    </div>
  );
};

export default SuccessPage;
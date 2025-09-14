const SuccessMessage = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div
      className="relative mb-4 p-5 rounded-xl shadow-lg 
                 bg-gradient-to-r from-green-400 via-emerald-400 to-teal-500 
                 text-white overflow-hidden 
                 transform transition-all duration-500 ease-out animate-[fadeIn_0.6s_ease-out]"
    >
      {/* Subtle glowing border effect */}
      <div className="absolute inset-0 rounded-xl border-2 border-white/20 opacity-50 animate-pulse"></div>

      <div className="relative flex items-start">
        {/* Success Icon */}
        <div className="flex-shrink-0 mr-3">
          <svg
            className="w-6 h-6 text-white drop-shadow-md animate-bounce"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        {/* Success Message */}
        <div className="flex-1">
          <h3 className="text-base font-bold tracking-wide">🎉 Success</h3>
          <p className="mt-1 text-sm opacity-90">{message}</p>
        </div>

        {/* Close Button */}
        {onClose && (
          <button
            onClick={onClose}
            className="flex-shrink-0 ml-3 text-white/80 hover:text-white transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default SuccessMessage;

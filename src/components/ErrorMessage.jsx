const ErrorMessage = ({ message, onRetry }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center fade-in">
    <div className="text-6xl mb-4">⚠️</div>
    <h2 className="text-xl font-bold text-primary mb-2">Something went wrong</h2>
    <p className="text-secondary mb-6 max-w-md">{message || 'Failed to load data. Please try again.'}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="bg-accent hover-accent text-white px-6 py-2 rounded-full font-semibold transition-colors"
      >
        Try Again
      </button>
    )}
  </div>
);

export default ErrorMessage;

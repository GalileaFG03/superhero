const EmptyState = ({ icon = '🦸', title = 'No heroes found', message = 'Try a different search or filter.' }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center fade-in">
    <div className="text-7xl mb-4">{icon}</div>
    <h2 className="text-xl font-bold text-primary mb-2">{title}</h2>
    <p className="text-secondary max-w-sm">{message}</p>
  </div>
);

export default EmptyState;

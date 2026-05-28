import { Link } from 'react-router-dom';

const NotFound = () => (
  <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 text-center fade-in">
    <div>
      <div className="text-8xl mb-4">🦸‍♂️</div>
      <h1 className="text-6xl font-extrabold text-accent mb-2">404</h1>
      <h2 className="text-2xl font-bold text-primary mb-3">Page Not Found</h2>
      <p className="text-secondary mb-8 max-w-sm mx-auto">
        Even superheroes get lost sometimes. This page doesn't exist.
      </p>
      <Link
        to="/"
        className="bg-accent hover-accent text-white font-semibold px-8 py-3 rounded-full transition-colors inline-block"
      >
        Back to Home
      </Link>
    </div>
  </main>
);

export default NotFound;

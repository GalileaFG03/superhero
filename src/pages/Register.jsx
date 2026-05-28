import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import RegisterForm from '../components/RegisterForm';

const Register = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) navigate('/', { replace: true });
  }, [isAuthenticated, navigate]);

  return (
    <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md fade-in">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🦸</div>
          <h1 className="text-3xl font-extrabold text-primary">Join the universe</h1>
          <p className="text-secondary mt-2">Create an account to save your favorite heroes</p>
        </div>
        <div className="bg-card border border-theme rounded-2xl p-8 shadow-2xl">
          <RegisterForm />
        </div>
      </div>
    </main>
  );
};

export default Register;

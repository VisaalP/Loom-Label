import { useContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext.js';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { registerUser, loginUser } = useContext(ShopContext);
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (isCreatingAccount && !formData.name.trim()) {
      setError('Name is required to create an account.');
      return;
    }

    const email = formData.email.trim();
    if (!email || !formData.password) {
      setError('Email and password are required.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const submit = async () => {
      setIsSubmitting(true);
      setError('');
      setSuccess('');

      try {
        if (isCreatingAccount) {
          const result = await registerUser({ ...formData, email });
          if (!result.success) {
            setError(result.message);
            return;
          }

          setIsCreatingAccount(false);
          setFormData((previous) => ({ ...previous, password: '' }));
          setSuccess(result.message);
          return;
        }

        const result = await loginUser({ ...formData, email });
        if (!result.success) {
          setError(result.message);
          return;
        }

        const destination = location.state?.from?.pathname || '/';
        navigate(destination, { replace: true });
      } catch {
        setError('Account access is unavailable in this browser. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    };

    submit();
  };

  return (
    <div className='flex min-h-[60vh] items-center justify-center py-12'>
      <div className='w-full max-w-md rounded-2xl border border-gray-200 bg-gray-50 p-8 shadow-sm'>
        <h1 className='mb-2 text-center text-2xl font-semibold text-gray-800'>
          {isCreatingAccount ? 'Create your account' : 'Welcome to Loom & Label'}
        </h1>
        <p className='mb-6 text-center text-sm text-gray-500'>
          {isCreatingAccount ? 'Create an account to start shopping.' : 'Sign in to continue to the store.'}
        </p>

        <form className='space-y-5' onSubmit={handleSubmit} noValidate>
          {isCreatingAccount && (
            <div>
              <label className='mb-2 block text-sm font-medium text-gray-700' htmlFor='name'>Name</label>
              <input
                id='name'
                type='text'
                name='name'
                value={formData.name}
                onChange={handleChange}
                autoComplete='name'
                className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 outline-none focus:border-gray-500'
                placeholder='Your name'
              />
            </div>
          )}
          <div>
            <label className='mb-2 block text-sm font-medium text-gray-700' htmlFor='email'>Email</label>
            <input
              id='email'
              type='email'
              name='email'
              value={formData.email}
              onChange={handleChange}
              autoComplete='email'
              className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 outline-none focus:border-gray-500'
              placeholder='you@example.com'
            />
          </div>

          <div>
            <label className='mb-2 block text-sm font-medium text-gray-700' htmlFor='password'>Password</label>
            <input
              id='password'
              type='password'
              name='password'
              value={formData.password}
              onChange={handleChange}
              autoComplete={isCreatingAccount ? 'new-password' : 'current-password'}
              className='w-full rounded-md border border-gray-300 bg-white px-3 py-2 outline-none focus:border-gray-500'
              placeholder={isCreatingAccount ? 'At least 6 characters' : 'Enter password'}
            />
          </div>

          {error && <p className='text-sm font-medium text-red-600'>{error}</p>}
          {success && <p className='text-sm font-medium text-green-700'>{success}</p>}

          <button
            type='submit'
            disabled={isSubmitting}
            className='w-full rounded-md bg-black px-4 py-3 text-sm font-medium text-white disabled:cursor-wait disabled:opacity-60'
          >
            {isSubmitting ? 'Please wait...' : isCreatingAccount ? 'Create account' : 'Sign in'}
          </button>
        </form>

        <p className='mt-6 text-center text-sm text-gray-600'>
          {isCreatingAccount ? 'Already have an account?' : 'New to Loom & Label?'}{' '}
          <button
            type='button'
            onClick={() => {
              setIsCreatingAccount((previous) => !previous);
              setError('');
              setSuccess('');
            }}
            className='font-medium text-gray-900 underline underline-offset-2'
          >
            {isCreatingAccount ? 'Sign in' : 'Create account'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
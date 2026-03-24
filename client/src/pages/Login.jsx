import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NeuInput from '../components/NeuInput';
import NeuButton from '../components/NeuButton';
import toast from 'react-hot-toast';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await login(email, password);
            toast.success('Welcome back!');
            navigate('/app/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Login failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-surface flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8 animate-fade-in-up">
                    <Link to="/" className="inline-flex items-center gap-2 no-underline">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                            <span className="text-white font-bold">BE</span>
                        </div>
                        <span className="text-xl font-bold text-slate-800 tracking-tight">
                            Bank<span className="text-primary-500">Easy</span>
                        </span>
                    </Link>
                </div>

                <div className="neu-card p-8 animate-fade-in-up animate-delay-100">
                    <h2 className="text-2xl font-bold text-slate-800 mb-1">Welcome Back</h2>
                    <p className="text-slate-500 text-sm mb-6">Sign in to your account</p>

                    <form onSubmit={handleSubmit}>
                        <NeuInput
                            label="Email Address"
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            required
                        />

                        <NeuInput
                            label="Password"
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                        />

                        <div className="mt-6">
                            <NeuButton
                                type="submit"
                                variant="primary"
                                fullWidth
                                disabled={isLoading}
                                className="py-3.5 text-base rounded-xl"
                            >
                                {isLoading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                                        Signing in...
                                    </span>
                                ) : (
                                    'Sign In'
                                )}
                            </NeuButton>
                        </div>
                    </form>

                    <p className="text-center text-sm text-slate-500 mt-6">
                        Don't have an account?{' '}
                        <Link to="/signup" className="text-primary-600 font-semibold hover:text-primary-700 no-underline">
                            Create one
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Login;

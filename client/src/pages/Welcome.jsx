import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NeuCard from '../components/NeuCard';
import { HiOutlineCurrencyDollar, HiOutlineSwitchHorizontal, HiOutlineShieldCheck, HiOutlineLightningBolt } from 'react-icons/hi';

function Welcome() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleAction = (path) => {
        navigate(user ? path : '/login');
    };

    return (
        <div className="min-h-screen bg-surface">
            {/* Header */}
            <nav className="px-6 py-5">
                <div className="max-w-5xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                            <span className="text-white font-bold text-sm">BE</span>
                        </div>
                        <span className="text-lg font-bold text-slate-800 tracking-tight">
                            Bank<span className="text-primary-500">Easy</span>
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        {user ? (
                            <button
                                onClick={() => navigate('/app/dashboard')}
                                className="neu-btn neu-btn-primary px-5 py-2.5 text-sm rounded-xl"
                            >
                                Dashboard →
                            </button>
                        ) : (
                            <>
                                <button
                                    onClick={() => navigate('/login')}
                                    className="neu-btn px-5 py-2.5 text-sm rounded-xl text-slate-600"
                                >
                                    Sign In
                                </button>
                                <button
                                    onClick={() => navigate('/signup')}
                                    className="neu-btn neu-btn-primary px-5 py-2.5 text-sm rounded-xl"
                                >
                                    Get Started
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <div className="max-w-5xl mx-auto px-6 pt-16 pb-12">
                <div className="text-center mb-16 animate-fade-in-up">
                    <h1 className="text-5xl font-extrabold text-slate-800 leading-tight mb-4">
                        Smart Banking,<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-400">
                            Made Simple.
                        </span>
                    </h1>
                    <p className="text-lg text-slate-500 max-w-xl mx-auto leading-relaxed">
                        Manage your finances with ease. Check balances, transfer money, and track every transaction — all in one beautiful interface.
                    </p>
                </div>

                {/* Action Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto mb-20">
                    <NeuCard
                        className="animate-fade-in-up animate-delay-100"
                        onClick={() => handleAction('/app/balance')}
                    >
                        <div className="flex flex-col items-center text-center py-4">
                            <div className="icon-circle mb-4 w-16 h-16">
                                <HiOutlineCurrencyDollar className="text-primary-500" size={28} />
                            </div>
                            <h3 className="text-lg font-bold text-slate-800 mb-2">Check Balance</h3>
                            <p className="text-sm text-slate-500">View your current account balance and transaction summary</p>
                        </div>
                    </NeuCard>

                    <NeuCard
                        className="animate-fade-in-up animate-delay-200"
                        onClick={() => handleAction('/app/transfer')}
                    >
                        <div className="flex flex-col items-center text-center py-4">
                            <div className="icon-circle mb-4 w-16 h-16">
                                <HiOutlineSwitchHorizontal className="text-accent-500" size={28} />
                            </div>
                            <h3 className="text-lg font-bold text-slate-800 mb-2">Transfer Money</h3>
                            <p className="text-sm text-slate-500">Send funds securely to any registered user instantly</p>
                        </div>
                    </NeuCard>
                </div>

                {/* Features */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                    <div className="text-center animate-fade-in-up animate-delay-200">
                        <div className="icon-circle mx-auto mb-3 w-12 h-12">
                            <HiOutlineShieldCheck className="text-primary-600" size={20} />
                        </div>
                        <h4 className="font-semibold text-slate-700 text-sm mb-1">Bank-Grade Security</h4>
                        <p className="text-xs text-slate-400">End-to-end encrypted with JWT authentication</p>
                    </div>
                    <div className="text-center animate-fade-in-up animate-delay-300">
                        <div className="icon-circle mx-auto mb-3 w-12 h-12">
                            <HiOutlineLightningBolt className="text-accent-500" size={20} />
                        </div>
                        <h4 className="font-semibold text-slate-700 text-sm mb-1">Instant Transfers</h4>
                        <p className="text-xs text-slate-400">Send money in real-time with zero delays</p>
                    </div>
                    <div className="text-center animate-fade-in-up animate-delay-400">
                        <div className="icon-circle mx-auto mb-3 w-12 h-12">
                            <HiOutlineCurrencyDollar className="text-primary-500" size={20} />
                        </div>
                        <h4 className="font-semibold text-slate-700 text-sm mb-1">Real-Time Balance</h4>
                        <p className="text-xs text-slate-400">Always know exactly where your money is</p>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="text-center py-8 border-t border-slate-200/50">
                <p className="text-xs text-slate-400">© 2026 BankEasy. Secure digital banking.</p>
            </footer>
        </div>
    );
}

export default Welcome;

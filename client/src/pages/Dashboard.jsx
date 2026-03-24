import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import NeuCard from '../components/NeuCard';
import { HiOutlineCurrencyDollar, HiOutlineSwitchHorizontal, HiOutlineClock, HiOutlineUser, HiOutlineSparkles } from 'react-icons/hi';

function Dashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();

    const formatBalance = (bal) =>
        new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(bal);

    const actions = [
        {
            title: 'Balance',
            desc: 'View your current balance',
            icon: HiOutlineCurrencyDollar,
            color: 'text-primary-500',
            bgColor: 'from-primary-50 to-primary-100',
            path: '/app/balance',
        },
        {
            title: 'Transfer',
            desc: 'Send money to others',
            icon: HiOutlineSwitchHorizontal,
            color: 'text-accent-500',
            bgColor: 'from-accent-50 to-accent-100',
            path: '/app/transfer',
        },
        {
            title: 'History',
            desc: 'View past transactions',
            icon: HiOutlineClock,
            color: 'text-primary-600',
            bgColor: 'from-primary-50 to-primary-100',
            path: '/app/history',
        },
        {
            title: 'Profile',
            desc: 'Manage your account',
            icon: HiOutlineUser,
            color: 'text-primary-700',
            bgColor: 'from-primary-50 to-primary-100',
            path: '/app/profile',
        },
        {
            title: 'AI Assistant',
            desc: 'Chat with our AI helper',
            icon: HiOutlineSparkles,
            color: 'text-primary-500',
            bgColor: 'from-primary-50 to-primary-100',
            path: null,
            isChat: true,
        },
    ];

    return (
        <div className="min-h-screen bg-surface">
            <Navbar />

            <div className="max-w-5xl mx-auto px-6 py-8">
                {/* Greeting */}
                <div className="mb-8 animate-fade-in-up">
                    <h1 className="text-2xl font-bold text-slate-800">
                        Hello, {user?.name?.split(' ')[0]} 👋
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">Here's your banking overview</p>
                </div>

                {/* Balance Card — gradient card like reference */}
                <div className="gradient-card p-6 mb-8 animate-fade-in-up animate-delay-100">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <p className="text-white/70 text-sm font-medium">Total Balance</p>
                            <h2 className="text-3xl font-extrabold text-white mt-1">
                                {user ? formatBalance(user.balance) : '---'}
                            </h2>
                        </div>
                        <div className="bg-white/20 rounded-xl px-3 py-1.5 backdrop-blur-sm">
                            <span className="text-white text-xs font-bold tracking-widest">BANK EASY</span>
                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-white/50 text-xs">Account Holder</p>
                            <p className="text-white font-medium text-sm">{user?.name}</p>
                        </div>
                        <div className="flex gap-1.5">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="w-2 h-2 rounded-full bg-white/40" />
                            ))}
                            <span className="text-white/60 text-xs ml-1 font-mono">
                                {user?.cid?.slice(-4) || '****'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Action Cards */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-5">
                    {actions.map((action, i) => (
                        <NeuCard
                            key={action.title}
                            className={`animate-fade-in-up animate-delay-${(i + 2) * 100}`}
                            onClick={() => {
                                if (action.isChat) {
                                    window.dispatchEvent(new CustomEvent('open-chatbot'));
                                } else {
                                    navigate(action.path);
                                }
                            }}
                        >
                            <div className="flex flex-col items-center text-center">
                                <div className="icon-circle mb-3 w-14 h-14">
                                    <action.icon className={action.color} size={24} />
                                </div>
                                <h3 className="font-semibold text-slate-800 text-sm">{action.title}</h3>
                                <p className="text-xs text-slate-400 mt-1">{action.desc}</p>
                            </div>
                        </NeuCard>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;

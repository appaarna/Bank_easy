import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { HiOutlineArrowUp, HiOutlineArrowDown, HiOutlineClock } from 'react-icons/hi';

function History() {
    const { api } = useAuth();
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const res = await api.get('/history');
                setTransactions(res.data.transactions);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    const formatAmount = (val) =>
        new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(val);

    const formatDate = (dt) => {
        const d = new Date(dt);
        return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    const formatTime = (dt) => {
        const d = new Date(dt);
        return d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    };

    const filtered = filter === 'all'
        ? transactions
        : transactions.filter((t) => t.type === filter);

    return (
        <div className="min-h-screen bg-surface">
            <Navbar />

            <div className="max-w-2xl mx-auto px-6 py-8">
                <div className="flex items-center justify-between mb-6 animate-fade-in-up">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">Transaction History</h1>
                        <p className="text-slate-500 text-sm mt-1">{transactions.length} transactions</p>
                    </div>
                    <div className="icon-circle w-12 h-12">
                        <HiOutlineClock className="text-primary-500" size={22} />
                    </div>
                </div>

                {/* Pill tabs */}
                <div className="neu-card-sm p-1.5 flex gap-1 mb-6 w-fit animate-fade-in-up animate-delay-100">
                    {['all', 'credit', 'debit'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setFilter(tab)}
                            className={`pill-tab ${filter === tab ? 'active' : ''}`}
                        >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="neu-card p-8 text-center">
                        <div className="w-5 h-5 rounded-full border-2 border-primary-500 border-t-transparent animate-spin mx-auto mb-2" />
                        <span className="text-slate-500 text-sm">Loading transactions...</span>
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="neu-card p-12 text-center animate-fade-in-up animate-delay-200">
                        <HiOutlineClock className="text-slate-300 mx-auto mb-3" size={40} />
                        <p className="text-slate-400 font-medium">No transactions yet</p>
                        <p className="text-slate-400 text-sm mt-1">Your transaction history will appear here</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {filtered.map((txn, i) => (
                            <div
                                key={txn.txn_id}
                                className={`neu-card-sm p-4 flex items-center gap-4 animate-fade-in-up`}
                                style={{ animationDelay: `${(i + 2) * 0.05}s`, opacity: 0 }}
                            >
                                <div className={`icon-circle w-11 h-11 flex-shrink-0 ${txn.type === 'credit' ? 'text-primary-500' : 'text-accent-500'
                                    }`}>
                                    {txn.type === 'credit' ? <HiOutlineArrowDown size={18} /> : <HiOutlineArrowUp size={18} />}
                                </div>

                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold text-slate-800 text-sm truncate">
                                        {txn.counterparty.name}
                                    </p>
                                    <p className="text-xs text-slate-400 truncate">
                                        {txn.description || txn.counterparty.email}
                                    </p>
                                </div>

                                <div className="text-right flex-shrink-0">
                                    <p className={`font-bold text-sm ${txn.type === 'credit' ? 'text-primary-600' : 'text-accent-600'
                                        }`}>
                                        {txn.type === 'credit' ? '+' : '-'}{formatAmount(txn.amount)}
                                    </p>
                                    <p className="text-xs text-slate-400">
                                        {formatDate(txn.created_at)}, {formatTime(txn.created_at)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default History;

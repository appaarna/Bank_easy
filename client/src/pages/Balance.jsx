import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { HiOutlineCurrencyDollar, HiOutlineRefresh } from 'react-icons/hi';

function Balance() {
    const { api } = useAuth();
    const [balance, setBalance] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchBalance = async () => {
        setLoading(true);
        try {
            const res = await api.get('/bank/balance');
            setBalance(res.data.balance);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBalance();
    }, []);

    const formatBalance = (bal) =>
        new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(bal);

    return (
        <div className="min-h-screen bg-surface">
            <Navbar />

            <div className="max-w-lg mx-auto px-6 py-12">
                <div className="text-center mb-8 animate-fade-in-up">
                    <h1 className="text-2xl font-bold text-slate-800">Account Balance</h1>
                    <p className="text-slate-500 text-sm mt-1">Your current available balance</p>
                </div>

                <div className="neu-card p-10 text-center animate-fade-in-up animate-delay-100">
                    <div className="icon-circle mx-auto mb-6 w-20 h-20">
                        <HiOutlineCurrencyDollar className="text-primary-500" size={36} />
                    </div>

                    {loading ? (
                        <div className="flex items-center justify-center gap-2 py-4">
                            <div className="w-5 h-5 rounded-full border-2 border-primary-500 border-t-transparent animate-spin" />
                            <span className="text-slate-500">Loading...</span>
                        </div>
                    ) : (
                        <>
                            <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-2">Available Balance</p>
                            <h2 className="text-4xl font-extrabold text-slate-800 mb-1">
                                {formatBalance(balance)}
                            </h2>
                            <p className="text-xs text-primary-500 font-medium">Indian Rupees</p>
                        </>
                    )}

                    <button
                        onClick={fetchBalance}
                        className="mt-8 icon-circle mx-auto text-primary-500"
                        title="Refresh"
                    >
                        <HiOutlineRefresh size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Balance;

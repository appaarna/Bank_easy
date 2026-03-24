import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import NeuInput from '../components/NeuInput';
import NeuButton from '../components/NeuButton';
import toast from 'react-hot-toast';
import { HiOutlineCheck, HiOutlineSwitchHorizontal } from 'react-icons/hi';

function Transfer() {
    const { api } = useAuth();
    const [recipient, setRecipient] = useState('');
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [success, setSuccess] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (parseFloat(amount) <= 0) {
            toast.error('Enter a valid amount');
            return;
        }
        setIsLoading(true);
        setSuccess(null);
        try {
            const res = await api.post('/bank/transfer', { recipient, amount: parseFloat(amount), description });
            setSuccess(res.data);
            toast.success('Transfer successful!');
            setRecipient('');
            setAmount('');
            setDescription('');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Transfer failed');
        } finally {
            setIsLoading(false);
        }
    };

    const formatAmount = (val) =>
        new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(val);

    return (
        <div className="min-h-screen bg-surface">
            <Navbar />

            <div className="max-w-lg mx-auto px-6 py-12">
                <div className="text-center mb-8 animate-fade-in-up">
                    <h1 className="text-2xl font-bold text-slate-800">Transfer Money</h1>
                    <p className="text-slate-500 text-sm mt-1">Send funds to any registered user</p>
                </div>

                {success ? (
                    <div className="neu-card p-8 text-center animate-fade-in-up">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-400 to-primary-500 flex items-center justify-center mx-auto mb-4">
                            <HiOutlineCheck className="text-white" size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2">Transfer Complete!</h3>
                        <p className="text-slate-500 text-sm mb-1">
                            Sent <span className="font-bold text-primary-600">{formatAmount(success.amount)}</span>
                        </p>
                        <p className="text-slate-400 text-sm">
                            to {success.recipient?.name} ({success.recipient?.email})
                        </p>
                        <NeuButton
                            variant="primary"
                            className="mt-6 rounded-xl"
                            onClick={() => setSuccess(null)}
                        >
                            Send Another
                        </NeuButton>
                    </div>
                ) : (
                    <div className="neu-card p-8 animate-fade-in-up animate-delay-100">
                        <div className="icon-circle mx-auto mb-6 w-14 h-14">
                            <HiOutlineSwitchHorizontal className="text-accent-500" size={24} />
                        </div>

                        <form onSubmit={handleSubmit}>
                            <NeuInput
                                label="Recipient Email or Phone"
                                id="recipient"
                                type="text"
                                value={recipient}
                                onChange={(e) => setRecipient(e.target.value)}
                                placeholder="recipient@example.com or phone"
                                required
                            />

                            <NeuInput
                                label="Amount (₹)"
                                id="amount"
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="0.00"
                                required
                            />

                            <NeuInput
                                label="Description (optional)"
                                id="description"
                                type="text"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                placeholder="What's this for?"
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
                                            Processing...
                                        </span>
                                    ) : (
                                        'Send Money'
                                    )}
                                </NeuButton>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Transfer;

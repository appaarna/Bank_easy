import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { HiOutlineUser, HiOutlineMail, HiOutlinePhone, HiOutlineCalendar } from 'react-icons/hi';

function Profile() {
    const { user } = useAuth();

    const formatDate = (dt) => {
        if (!dt) return '—';
        return new Date(dt).toLocaleDateString('en-IN', {
            day: 'numeric', month: 'long', year: 'numeric',
        });
    };

    const details = [
        { icon: HiOutlineUser, label: 'Full Name', value: user?.name },
        { icon: HiOutlineMail, label: 'Email Address', value: user?.email },
        { icon: HiOutlinePhone, label: 'Phone Number', value: user?.phone },
        { icon: HiOutlineCalendar, label: 'Member Since', value: formatDate(user?.created_at) },
    ];

    return (
        <div className="min-h-screen bg-surface">
            <Navbar />

            <div className="max-w-lg mx-auto px-6 py-12">
                <div className="text-center mb-8 animate-fade-in-up">
                    <h1 className="text-2xl font-bold text-slate-800">Your Profile</h1>
                    <p className="text-slate-500 text-sm mt-1">Account information</p>
                </div>

                {/* Avatar Card */}
                <div className="neu-card p-8 text-center mb-6 animate-fade-in-up animate-delay-100">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center mx-auto mb-4">
                        <span className="text-white text-2xl font-bold">
                            {user?.name?.charAt(0)?.toUpperCase() || '?'}
                        </span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-800">{user?.name}</h2>
                    <p className="text-slate-500 text-sm">{user?.email}</p>
                </div>

                {/* Details */}
                <div className="space-y-3 animate-fade-in-up animate-delay-200">
                    {details.map((item) => (
                        <div key={item.label} className="neu-card-sm p-4 flex items-center gap-4">
                            <div className="icon-circle w-11 h-11 flex-shrink-0">
                                <item.icon className="text-primary-500" size={18} />
                            </div>
                            <div>
                                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">{item.label}</p>
                                <p className="text-sm font-semibold text-slate-800">{item.value || '—'}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Profile;

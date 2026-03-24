import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HiOutlineLogout, HiOutlineHome } from 'react-icons/hi';

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    const isAppRoute = location.pathname.startsWith('/app');

    return (
        <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-slate-200/50">
            <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
                <div
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => navigate(user ? '/app/dashboard' : '/')}
                >
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                        <span className="text-white font-bold text-sm">BE</span>
                    </div>
                    <span className="text-lg font-bold text-slate-800 tracking-tight">
                        Bank<span className="text-primary-500">Easy</span>
                    </span>
                </div>

                {user && isAppRoute && (
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => navigate('/app/dashboard')}
                            className="icon-circle text-primary-600"
                            title="Dashboard"
                        >
                            <HiOutlineHome size={18} />
                        </button>
                        <button
                            onClick={handleLogout}
                            className="icon-circle text-accent-500"
                            title="Logout"
                        >
                            <HiOutlineLogout size={18} />
                        </button>
                        <div className="ml-2 neu-card-sm px-3 py-1.5">
                            <span className="text-xs text-slate-500 font-medium">
                                {user.name}
                            </span>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}

export default Navbar;

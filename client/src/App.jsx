import { Routes, Route } from 'react-router-dom';
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Balance from './pages/Balance';
import Transfer from './pages/Transfer';
import History from './pages/History';
import Profile from './pages/Profile';
import ProtectedRoute from './routes/ProtectedRoute';
import ChatBot from './components/ChatBot';

function App() {
    return (
        <div className="min-h-screen bg-surface">
            <Routes>
                <Route path="/" element={<Welcome />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route element={<ProtectedRoute />}>
                    <Route path="/app/dashboard" element={<Dashboard />} />
                    <Route path="/app/balance" element={<Balance />} />
                    <Route path="/app/transfer" element={<Transfer />} />
                    <Route path="/app/history" element={<History />} />
                    <Route path="/app/profile" element={<Profile />} />
                </Route>
            </Routes>
            <ChatBot />
        </div>
    );
}

export default App;

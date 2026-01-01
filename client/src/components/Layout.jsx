import React from 'react';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';
import { LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Layout = ({ children }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            <Sidebar />

            <div className="flex-1 md:mr-64 transition-all duration-300">
                <header className="bg-white shadow-sm p-4 flex justify-between items-center sticky top-0 z-10">
                    <h2 className="text-lg font-bold text-gray-700">Platform Code System</h2>
                    <button onClick={handleLogout} className="text-red-600 hover:text-red-700 flex items-center gap-2 text-sm font-medium">
                        <LogOut size={18} />
                        Logout
                    </button>
                </header>

                <main className="p-6">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;

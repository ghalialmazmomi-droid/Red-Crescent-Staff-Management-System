import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Users, Calendar, Clock, FileText } from 'lucide-react';

const Sidebar = () => {
    const { user } = useAuth();
    const isAdmin = user?.role === 'admin';

    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-green-800 text-white' : 'text-green-100 hover:bg-green-700'
        }`;

    return (
        <aside className="w-64 bg-[var(--primary)] text-white h-screen fixed right-0 top-0 overflow-y-auto hidden md:flex flex-col">
            <div className="p-6 text-center border-b border-green-700">
                <h1 className="text-xl font-bold">Red Crescent</h1>
                <p className="text-xs text-green-200 mt-1">Staff Management System</p>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                <NavLink to="/" className={linkClass}>
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </NavLink>

                {isAdmin && (
                    <NavLink to="/employees" className={linkClass}>
                        <Users size={20} />
                        <span>Employees</span>
                    </NavLink>
                )}

                <NavLink to="/schedule" className={linkClass}>
                    <Calendar size={20} />
                    <span>Duty Schedule</span>
                </NavLink>

                <NavLink to="/leaves" className={linkClass}>
                    <FileText size={20} />
                    <span>Leave Requests</span>
                </NavLink>

                {/* Add more links as needed */}
            </nav>

            <div className="p-4 border-t border-green-700">
                <div className="flex items-center gap-3">
                    <img
                        src={user?.photo || "https://ui-avatars.com/api/?name=" + user?.name}
                        alt="Profile"
                        className="w-10 h-10 rounded-full border-2 border-green-400"
                    />
                    <div className="overflow-hidden">
                        <p className="text-sm font-medium truncate">{user?.name}</p>
                        <p className="text-xs text-green-300 truncate">{user?.jobTitle}</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;

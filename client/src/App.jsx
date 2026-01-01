import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Layout from './components/Layout';
import { AuthProvider, useAuth } from './context/AuthContext';
import Employees from './pages/Employees';
import Schedule from './pages/Schedule';
import Leaves from './pages/Leaves';

const PrivateRoute = ({ children }) => {
    const { user } = useAuth();
    return user ? <Layout>{children}</Layout> : <Navigate to="/login" />;
};

function App() {
    return (
        <AuthProvider>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route
                    path="/"
                    element={
                        <PrivateRoute>
                            <Dashboard />
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/employees"
                    element={
                        <PrivateRoute>
                            <Employees />
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/schedule"
                    element={
                        <PrivateRoute>
                            <Schedule />
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/leaves"
                    element={
                        <PrivateRoute>
                            <Leaves />
                        </PrivateRoute>
                    }
                />
            </Routes>
        </AuthProvider>
    );
}

export default App;

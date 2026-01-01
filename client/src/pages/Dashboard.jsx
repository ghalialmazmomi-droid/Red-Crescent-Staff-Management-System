import React from 'react';

const Dashboard = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card border-l-4 border-green-600">
                    <h3 className="text-gray-500 text-sm font-medium">On Duty Employees</h3>
                    <p className="text-3xl font-bold mt-2">12</p>
                </div>
                <div className="card border-l-4 border-yellow-500">
                    <h3 className="text-gray-500 text-sm font-medium">Pending Requests</h3>
                    <p className="text-3xl font-bold mt-2">3</p>
                </div>
                <div className="card border-l-4 border-blue-500">
                    <h3 className="text-gray-500 text-sm font-medium">Total Staff</h3>
                    <p className="text-3xl font-bold mt-2">45</p>
                </div>
            </div>

            <div className="card">
                <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
                <p className="text-gray-500">System initialization complete.</p>
            </div>
        </div>
    );
};

export default Dashboard;

import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const Schedule = () => {
    const { user } = useAuth();
    const isAdmin = user?.role === 'admin';
    const [schedule, setSchedule] = useState([]);

    // Placeholder for schedule functionality
    // Since full calendar UI is complex, we will show a list for now

    useEffect(() => {
        const fetchSchedule = async () => {
            try {
                const { data } = await api.get('/schedule');
                setSchedule(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchSchedule();
    }, []);

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Monthly Duty Schedule</h1>

            <div className="card">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold">Upcoming Duties</h3>
                    {isAdmin && (
                        <button className="btn btn-primary text-sm">
                            + Add Schedule
                        </button>
                    )}
                </div>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Staff Member</th>
                                <th>Date</th>
                                <th>Shift</th>
                                <th>Location</th>
                            </tr>
                        </thead>
                        <tbody>
                            {schedule.map((item) => (
                                <tr key={item._id}>
                                    <td className="font-medium">{item.user?.name}</td>
                                    <td>{new Date(item.date).toLocaleDateString()}</td>
                                    <td>{item.shiftStart} - {item.shiftEnd}</td>
                                    <td>{item.location}</td>
                                </tr>
                            ))}
                            {schedule.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="text-center text-gray-500 py-4">No schedule entries found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Schedule;

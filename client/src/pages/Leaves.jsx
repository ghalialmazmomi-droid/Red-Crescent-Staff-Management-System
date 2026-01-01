import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { Check, X, Clock, AlertTriangle } from 'lucide-react';

const Leaves = () => {
    const { user } = useAuth();
    const [leaves, setLeaves] = useState([]);
    const [formData, setFormData] = useState({
        startDate: '',
        endDate: '',
        type: 'Annual',
        notes: ''
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const isAdmin = user?.role === 'admin';

    useEffect(() => {
        fetchLeaves();
    }, []);

    const fetchLeaves = async () => {
        try {
            const { data } = await api.get('/leaves');
            setLeaves(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            await api.post('/leaves', formData);
            setSuccess('Request submitted successfully!');
            fetchLeaves();
            setFormData({ ...formData, notes: '' }); // Reset partial form
        } catch (err) {
            setError(err.response?.data?.message || 'Submission failed');
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            await api.put(`/leaves/${id}`, { status });
            fetchLeaves();
        } catch (err) {
            alert(err.response?.data?.message || 'Update failed');
        }
    };

    const StatusBadge = ({ status }) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800',
            approved: 'bg-green-100 text-green-800',
            rejected: 'bg-red-100 text-red-800'
        };
        return (
            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colors[status]}`}>
                {status.toUpperCase()}
            </span>
        );
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Leave Management</h1>

            {/* Leave Request Form (Visible to all) */}
            <div className="card">
                <h3 className="text-lg font-bold mb-4">Submit New Request</h3>
                {error && <div className="p-3 mb-4 bg-red-50 text-red-700 rounded flex items-center gap-2"><AlertTriangle size={16} />{error}</div>}
                {success && <div className="p-3 mb-4 bg-green-50 text-green-700 rounded flex items-center gap-2"><Check size={16} />{success}</div>}

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Start Date</label>
                        <input
                            type="date"
                            required
                            className="form-input"
                            value={formData.startDate}
                            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">End Date</label>
                        <input
                            type="date"
                            required
                            className="form-input"
                            value={formData.endDate}
                            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Type</label>
                        <select
                            className="form-input"
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        >
                            <option>Annual</option>
                            <option>Sick</option>
                            <option>Emergency</option>
                        </select>
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium mb-1">Notes</label>
                        <textarea
                            className="form-input"
                            rows="2"
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        ></textarea>
                    </div>
                    <div className="md:col-span-2">
                        <button type="submit" className="btn btn-primary w-full md:w-auto">Submit Request</button>
                    </div>
                </form>
            </div>

            {/* Leaves List */}
            <div className="card overflow-hidden">
                <h3 className="text-lg font-bold mb-4">History & Requests</h3>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                {isAdmin && <th>Employee</th>}
                                <th>Type</th>
                                <th>Dates</th>
                                <th>Status</th>
                                {isAdmin && <th>Actions</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {leaves.map((leave) => (
                                <tr key={leave._id}>
                                    {isAdmin && <td className="font-medium">{leave.user?.name || 'Unknown'}</td>}
                                    <td>{leave.type}</td>
                                    <td>
                                        {new Date(leave.startDate).toLocaleDateString()} - {' '}
                                        {new Date(leave.endDate).toLocaleDateString()}
                                    </td>
                                    <td><StatusBadge status={leave.status} /></td>
                                    {isAdmin && (
                                        <td>
                                            {leave.status === 'pending' && (
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleStatusUpdate(leave._id, 'approved')}
                                                        className="p-1 bg-green-100 text-green-700 rounded hover:bg-green-200"
                                                        title="Approve"
                                                    >
                                                        <Check size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleStatusUpdate(leave._id, 'rejected')}
                                                        className="p-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
                                                        title="Reject"
                                                    >
                                                        <X size={18} />
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    )}
                                </tr>
                            ))}
                            {leaves.length === 0 && (
                                <tr>
                                    <td colSpan="5" className="text-center text-gray-500 py-4">No leave records found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Leaves;

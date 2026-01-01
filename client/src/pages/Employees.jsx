import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { UserPlus, Search, Edit2, Trash2 } from 'lucide-react';

const Employees = () => {
    const [employees, setEmployees] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '', email: '', employeeId: '', jobTitle: '', department: '', password: 'password123', role: 'employee'
    });

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const { data } = await api.get('/users');
            setEmployees(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await api.post('/users', formData);
            setShowModal(false);
            fetchEmployees();
            setFormData({ name: '', email: '', employeeId: '', jobTitle: '', department: '', password: 'password123', role: 'employee' });
        } catch (error) {
            alert('Failed to add employee');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">Employee Management</h1>
                <button onClick={() => setShowModal(true)} className="btn btn-primary gap-2">
                    <UserPlus size={18} />
                    Add Employee
                </button>
            </div>

            <div className="card">
                <div className="flex items-center gap-2 mb-4 bg-gray-50 p-2 rounded border border-gray-200 w-full md:w-1/3">
                    <Search size={18} className="text-gray-400" />
                    <input type="text" placeholder="Search employees..." className="bg-transparent outline-none w-full text-sm" />
                </div>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>ID</th>
                                <th>Role</th>
                                <th>Department</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees.map((emp) => (
                                <tr key={emp._id}>
                                    <td className="font-medium">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-xs">
                                                {emp.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p>{emp.name}</p>
                                                <p className="text-xs text-gray-500">{emp.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td>{emp.employeeId}</td>
                                    <td>
                                        <span className={`badge ${emp.role === 'admin' ? 'badge-warning' : 'bg-gray-100'}`}>
                                            {emp.role === 'admin' ? 'Supervisor' : 'Staff'}
                                        </span>
                                    </td>
                                    <td>{emp.department}</td>
                                    <td>
                                        <span className={`badge ${emp.currentStatus === 'On Duty' ? 'badge-success' : 'badge-danger'}`}>
                                            {emp.currentStatus}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="flex gap-2">
                                            <button className="text-blue-600 hover:text-blue-800"><Edit2 size={16} /></button>
                                            {/* <button className="text-red-600 hover:text-red-800"><Trash2 size={16} /></button> */}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Simple Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-lg">
                        <h2 className="text-xl font-bold mb-4">New Employee</h2>
                        <form onSubmit={handleAdd} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <input placeholder="Full Name" required className="form-input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
                                <input placeholder="Employee ID" required className="form-input" value={formData.employeeId} onChange={e => setFormData({ ...formData, employeeId: e.target.value })} />
                                <input placeholder="Email" type="email" required className="form-input" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
                                <input placeholder="Job Title" required className="form-input" value={formData.jobTitle} onChange={e => setFormData({ ...formData, jobTitle: e.target.value })} />
                                <input placeholder="Department" required className="form-input" value={formData.department} onChange={e => setFormData({ ...formData, department: e.target.value })} />
                                <select className="form-input" value={formData.role} onChange={e => setFormData({ ...formData, role: e.target.value })}>
                                    <option value="employee">Regular Staff</option>
                                    <option value="admin">Supervisor</option>
                                </select>
                            </div>
                            <div className="flex justify-end gap-2 mt-4">
                                <button type="button" onClick={() => setShowModal(false)} className="btn bg-gray-200 hover:bg-gray-300">Cancel</button>
                                <button type="submit" className="btn btn-primary">Create Account</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Employees;

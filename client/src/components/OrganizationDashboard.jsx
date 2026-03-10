import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, Calendar, MapPin, Phone, Users, PlusCircle, XCircle } from 'lucide-react';

const OrganizationDashboard = () => {
    const { user } = useAuth();
    const [camps, setCamps] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        title: '',
        organization: user.name,
        date: '',
        startTime: '09:00 AM',
        endTime: '05:00 PM',
        location: '',
        city: user.city || '',
        contactPhone: user.phone || '',
        description: ''
    });

    const fetchMyCamps = async () => {
        setLoading(true);
        try {
            // Updated our backend route to filter by org if needed, 
            // but for now let's just show all or add an endpoint for 'my camps'
            const { data } = await axios.get('/camps', { params: { city: user.city } });
            // For simplicity in this demo, showing matches by organization name
            setCamps(data.filter(c => c.organization === user.name));
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyCamps();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/camps', formData);
            setShowForm(false);
            setFormData({ ...formData, title: '', location: '', description: '' });
            fetchMyCamps();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to create camp');
        }
    };

    return (
        <div className="space-y-8">
            <div className="bg-gray-900 text-white p-8 rounded-[2rem] shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                    <h1 className="text-3xl font-black">Admin Panel: {user.name}</h1>
                    <p className="opacity-70 mt-1 font-medium">Manage your Blood Donation Camps and Drives.</p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-blue-600 text-white px-6 py-3 rounded-2xl flex items-center gap-2 font-black shadow-lg hover:bg-blue-700 transition-all uppercase text-xs"
                >
                    {showForm ? <XCircle size={18} /> : <PlusCircle size={18} />}
                    {showForm ? 'Cancel' : 'Organize New Camp'}
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} className="bg-white p-8 rounded-[2rem] border border-blue-100 shadow-xl space-y-6">
                    <h2 className="text-xl font-black text-blue-600">Camp Details</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Event Title</label>
                            <input
                                type="text"
                                required
                                placeholder="e.g. Mega Sunday Blood Drive"
                                className="w-full px-4 py-3 rounded-2xl border border-gray-100 focus:ring-2 focus:ring-blue-100 outline-none"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Event Date</label>
                            <input
                                type="date"
                                required
                                className="w-full px-4 py-3 rounded-2xl border border-gray-100 focus:ring-2 focus:ring-blue-100 outline-none"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Full Address</label>
                            <input
                                type="text"
                                required
                                placeholder="Street, Landmark"
                                className="w-full px-4 py-3 rounded-2xl border border-gray-100 focus:ring-2 focus:ring-blue-100 outline-none"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">City</label>
                            <input
                                type="text"
                                required
                                className="w-full px-4 py-3 rounded-2xl border border-gray-100 focus:ring-2 focus:ring-blue-100 outline-none"
                                value={formData.city}
                                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Contact Phone</label>
                            <input
                                type="text"
                                required
                                className="w-full px-4 py-3 rounded-2xl border border-gray-100 focus:ring-2 focus:ring-blue-100 outline-none"
                                value={formData.contactPhone}
                                onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Additional Instructions (Optional)</label>
                        <textarea
                            rows="2"
                            placeholder="Things donors should know..."
                            className="w-full px-4 py-3 rounded-2xl border border-gray-100 focus:ring-2 focus:ring-blue-100 outline-none"
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        ></textarea>
                    </div>

                    <button type="submit" className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl hover:bg-blue-700 shadow-lg transition-all text-sm tracking-widest">
                        POST CAMP LIVE
                    </button>
                </form>
            )}

            <div className="space-y-4">
                <h2 className="text-xl font-black text-gray-800 flex items-center gap-2">
                    <Calendar className="text-blue-500" /> Your Scheduled Camps
                </h2>

                {loading ? (
                    <div className="py-20 text-center font-bold text-gray-300">Loading your events...</div>
                ) : camps.length === 0 ? (
                    <div className="py-20 text-center bg-white rounded-[2rem] border-2 border-dashed border-gray-100 text-gray-400 font-medium">
                        You haven't scheduled any camps yet. Start by clicking the blue button!
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {camps.map(camp => (
                            <div key={camp._id} className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col justify-between">
                                <div>
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="bg-blue-50 px-4 py-2 rounded-2xl">
                                            <span className="text-blue-600 font-black text-sm">{new Date(camp.date).toLocaleDateString()}</span>
                                        </div>
                                        <span className="text-[10px] font-black uppercase text-green-500 tracking-widest">Active</span>
                                    </div>
                                    <h3 className="text-xl font-black text-gray-800 uppercase">{camp.title}</h3>
                                    <p className="text-sm font-bold text-gray-400 mt-2 flex items-center gap-2">
                                        <MapPin size={14} /> {camp.location}, {camp.city}
                                    </p>
                                </div>
                                <div className="mt-8 flex gap-2">
                                    <button className="flex-1 border-2 border-gray-100 text-gray-400 font-black py-2 rounded-xl text-[10px] hover:bg-gray-50 transition-all">
                                        EDIT
                                    </button>
                                    <button className="flex-1 border-2 border-red-50 text-red-500 font-black py-2 rounded-xl text-[10px] hover:bg-red-50 transition-all flex items-center justify-center gap-1">
                                        <Trash2 size={12} /> DELETE
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrganizationDashboard;

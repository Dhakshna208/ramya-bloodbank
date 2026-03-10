import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Search, MapPin, Phone, Plus, Droplet, User, XCircle, CheckCircle } from 'lucide-react';

const RequestForm = ({ onComplete }) => {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        bloodType: 'O+',
        unitsNeeded: 1,
        city: user?.city || '',
        hospitalName: '',
        contactName: user?.name || '',
        contactPhone: user?.phone || '',
        urgency: 'high',
        isEmergency: false,
        description: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/requests', formData);
            onComplete();
        } catch (err) {
            alert(err.response?.data?.message || 'Error creating request');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-xl space-y-4 border border-red-100">
            <h2 className="text-xl font-bold text-red-700">New Blood Request</h2>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="text-xs font-bold text-gray-500 uppercase">Blood Type</label>
                    <select
                        className="w-full p-2 border rounded-lg bg-white mt-1"
                        value={formData.bloodType}
                        onChange={(e) => setFormData({ ...formData, bloodType: e.target.value })}
                    >
                        {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(t => (
                            <option key={t} value={t}>{t}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="text-xs font-bold text-gray-500 uppercase">Units</label>
                    <input
                        type="number"
                        min="1"
                        className="w-full p-2 border rounded-lg mt-1"
                        value={formData.unitsNeeded}
                        onChange={(e) => setFormData({ ...formData, unitsNeeded: e.target.value })}
                    />
                </div>
            </div>
            <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Hospital Name</label>
                <input
                    type="text"
                    required
                    className="w-full p-2 border rounded-lg mt-1"
                    value={formData.hospitalName}
                    onChange={(e) => setFormData({ ...formData, hospitalName: e.target.value })}
                />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="text-xs font-bold text-gray-500 uppercase">City</label>
                    <input
                        type="text"
                        required
                        className="w-full p-2 border rounded-lg mt-1"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    />
                </div>
                <div>
                    <label className="text-xs font-bold text-gray-500 uppercase">Urgency</label>
                    <select
                        className="w-full p-2 border rounded-lg bg-white mt-1"
                        value={formData.urgency}
                        onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                    >
                        <option value="moderate">Moderate</option>
                        <option value="high">High</option>
                        <option value="critical">Critical</option>
                    </select>
                </div>
            </div>
            <div className="flex items-center gap-2 bg-red-50 p-2 rounded-lg border border-red-100">
                <input
                    type="checkbox"
                    id="isEmergency"
                    className="w-4 h-4 text-red-600 rounded"
                    checked={formData.isEmergency}
                    onChange={(e) => setFormData({ ...formData, isEmergency: e.target.checked })}
                />
                <label htmlFor="isEmergency" className="text-sm font-bold text-red-700 cursor-pointer">
                    ⚡ This is a Life-Threatening Emergency (Flash Alert)
                </label>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="text-xs font-bold text-gray-500 uppercase">Contact Name</label>
                    <input
                        type="text"
                        required
                        className="w-full p-2 border rounded-lg mt-1"
                        value={formData.contactName}
                        onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    />
                </div>
                <div>
                    <label className="text-xs font-bold text-gray-500 uppercase">Contact Phone</label>
                    <input
                        type="text"
                        required
                        className="w-full p-2 border rounded-lg mt-1"
                        value={formData.contactPhone}
                        onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                    />
                </div>
            </div>
            <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Notes (Optional)</label>
                <textarea
                    className="w-full p-2 border rounded-lg mt-1 text-sm"
                    rows="2"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                ></textarea>
            </div>
            <button type="submit" className="w-full bg-red-600 text-white font-bold py-3 rounded-xl hover:bg-red-700 transition-all">
                Post Request
            </button>
        </form>
    );
};

const RequesterDashboard = () => {
    const [myRequests, setMyRequests] = useState([]);
    const [donors, setDonors] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [loadingDonors, setLoadingDonors] = useState(false);
    const [filterCity, setFilterCity] = useState('');
    const [filterBloodType, setFilterBloodType] = useState('');

    const fetchMyRequests = async () => {
        try {
            const { data } = await axios.get('/requests/my');
            setMyRequests(data);
        } catch (e) { console.error(e); }
    }

    const fetchDonors = async () => {
        setLoadingDonors(true);
        try {
            const { data } = await axios.get('/requests/donors', {
                params: { city: filterCity, bloodType: filterBloodType }
            });
            setDonors(data);
        } catch (e) { console.error(e); }
        finally { setLoadingDonors(false); }
    }

    useEffect(() => {
        fetchMyRequests();
    }, []);

    useEffect(() => {
        if (filterCity || filterBloodType) {
            fetchDonors();
        }
    }, [filterCity, filterBloodType]);

    const handleUpdateStatus = async (id, status) => {
        try {
            await axios.patch(`/requests/${id}`, { status });
            fetchMyRequests();
        } catch (e) { console.error(e); }
    }

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800">My Requests</h1>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-red-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-bold hover:shadow-lg transition-all"
                >
                    {showForm ? <XCircle size={18} /> : <Plus size={18} />}
                    {showForm ? 'Close' : 'Request Blood'}
                </button>
            </div>

            {showForm && (
                <RequestForm onComplete={() => { setShowForm(false); fetchMyRequests(); }} />
            )}

            {myRequests.length === 0 ? (
                <div className="bg-white p-10 rounded-2xl border-2 border-dashed text-center text-gray-500">
                    You haven't posted any requests yet.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {myRequests.map(req => (
                        <div key={req._id} className={`p-5 rounded-2xl border-2 transition-all ${req.status === 'open' ? 'bg-white border-red-100 shadow-sm' : 'bg-gray-50 border-gray-100 opacity-60'}`}>
                            <div className="flex justify-between items-center mb-2">
                                <span className={`text-[10px] font-bold uppercase ${req.status === 'open' ? 'text-green-600' : 'text-gray-400'}`}>
                                    {req.status}
                                </span>
                                <span className="text-xs text-gray-400">{new Date(req.createdAt).toLocaleDateString()}</span>
                            </div>
                            <h3 className="text-lg font-bold">{req.hospitalName}</h3>
                            <p className="text-sm text-gray-600 mb-4">{req.bloodType} • {req.unitsNeeded} Units • {req.city}</p>

                            {req.status === 'open' && (
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleUpdateStatus(req._id, 'fulfilled')}
                                        className="flex-1 bg-green-50 text-green-600 border border-green-200 py-1.5 rounded-lg text-xs font-bold hover:bg-green-100 transition-colors"
                                    >
                                        Mark Fulfilled
                                    </button>
                                    <button
                                        onClick={() => handleUpdateStatus(req._id, 'cancelled')}
                                        className="flex-1 bg-gray-50 text-gray-600 border border-gray-200 py-1.5 rounded-lg text-xs font-bold hover:bg-gray-100 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            <hr className="border-gray-200" />

            {/* Donor Search Section */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                    <Search className="text-blue-500" /> Search for Donors
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                        type="text"
                        placeholder="Enter City..."
                        className="w-full p-2 border rounded-xl"
                        value={filterCity}
                        onChange={(e) => setFilterCity(e.target.value)}
                    />
                    <select
                        className="w-full p-2 border rounded-xl bg-white"
                        value={filterBloodType}
                        onChange={(e) => setFilterBloodType(e.target.value)}
                    >
                        <option value="">Any Blood Type</option>
                        {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(t => (
                            <option key={t} value={t}>{t}</option>
                        ))}
                    </select>
                </div>

                {loadingDonors ? (
                    <div className="text-center py-6">Searching...</div>
                ) : donors.length === 0 ? (
                    <div className="text-center py-6 text-gray-400 italic">
                        {filterCity || filterBloodType ? 'No donors found for this search.' : 'Type a city to find available donors.'}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {donors.map(donor => (
                            <div key={donor._id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center">
                                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 mb-2">
                                    <Droplet size={24} className="fill-current" />
                                </div>
                                <h4 className="font-bold text-gray-800">{donor.name}</h4>
                                <p className="text-xs text-red-600 font-black mb-2">{donor.bloodType}</p>
                                <p className="text-xs text-gray-500 flex items-center gap-1 mb-3">
                                    <MapPin size={12} /> {donor.city}
                                </p>
                                <a
                                    href={`tel:${donor.phone}`}
                                    className="w-full bg-blue-600 text-white text-xs font-bold py-2 rounded-lg text-center hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                                >
                                    <Phone size={14} /> Call Donor
                                </a>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default RequesterDashboard;

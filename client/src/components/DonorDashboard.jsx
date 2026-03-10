import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Search, MapPin, Phone, AlertTriangle, User, CheckCircle, Droplet, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const DonorDashboard = () => {
    const { user } = useAuth();
    const [requests, setRequests] = useState([]);
    const [camps, setCamps] = useState([]); // Added camps teaser
    const [loading, setLoading] = useState(true);
    const [filterCity, setFilterCity] = useState(user?.city || '');
    const [filterBloodType, setFilterBloodType] = useState(user?.bloodType || '');

    const fetchData = async () => {
        setLoading(true);
        try {
            const [reqRes, campRes] = await Promise.all([
                axios.get('/requests/all', { params: { city: filterCity, bloodType: filterBloodType } }),
                axios.get('/camps', { params: { city: filterCity } })
            ]);
            setRequests(reqRes.data);
            setCamps(campRes.data.slice(0, 2)); // Show only top 2
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [filterCity, filterBloodType]);

    // Separate emergency requests
    const emergencyReqs = requests.filter(r => r.isEmergency);
    const normalReqs = requests.filter(r => !r.isEmergency);

    return (
        <div className="space-y-8">
            {/* Header section remains same */}
            <div className="bg-gradient-to-br from-red-600 to-red-700 text-white p-8 rounded-[2rem] shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-3xl font-black">Life Flow • {user.name}</h1>
                    <p className="opacity-90 mt-1 font-medium italic">Active {user.bloodType} Donor in {user.city}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <span className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl text-xs font-bold border border-white/10 flex items-center gap-2">
                            <CheckCircle size={14} /> Available to Donate
                        </span>
                        <Link to="/camps" className="bg-white text-red-600 px-4 py-2 rounded-2xl text-xs font-black shadow-lg hover:bg-gray-100 transition-all flex items-center gap-2">
                            <Users size={14} /> View Donation Camps
                        </Link>
                    </div>
                </div>
                <Droplet className="absolute -right-10 -bottom-10 text-white/10 w-64 h-64 rotate-12" />
            </div>

            {/* Emergency Alerts Section */}
            {emergencyReqs.length > 0 && (
                <div className="space-y-4">
                    <h2 className="text-xl font-black text-red-600 flex items-center gap-3 animate-pulse">
                        <div className="w-3 h-3 bg-red-600 rounded-full"></div>
                        LIVE EMERGENCY ALERTS
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {emergencyReqs.map(req => (
                            <RequestCard key={req._id} req={req} isEmergency />
                        ))}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <h2 className="text-xl font-black text-gray-800 tracking-tight">Requirement Feed</h2>
                        <div className="flex gap-2">
                            <div className="relative">
                                <MapPin className="absolute left-3 top-2.5 text-gray-400" size={14} />
                                <input
                                    type="text"
                                    placeholder="City"
                                    className="pl-9 pr-4 py-2 text-xs border border-gray-100 rounded-xl bg-white shadow-sm focus:ring-2 focus:ring-red-100 outline-none w-32"
                                    value={filterCity}
                                    onChange={(e) => setFilterCity(e.target.value)}
                                />
                            </div>
                            <select
                                className="px-3 py-2 text-xs border border-gray-100 rounded-xl bg-white shadow-sm focus:ring-2 focus:ring-red-100 outline-none font-bold"
                                value={filterBloodType}
                                onChange={(e) => setFilterBloodType(e.target.value)}
                            >
                                <option value="">Blood Type</option>
                                {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(t => (
                                    <option key={t} value={t}>{t}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {loading ? (
                        <div className="py-20 text-center font-bold text-gray-300 italic">Searching for requests...</div>
                    ) : normalReqs.length === 0 ? (
                        <div className="py-20 text-center bg-white rounded-[2rem] border-2 border-dashed border-gray-100 text-gray-400 font-medium italic">
                            No other blood requirements found in this area.
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {normalReqs.map(req => (
                                <RequestCard key={req._id} req={req} />
                            ))}
                        </div>
                    )}
                </div>

                <div className="space-y-6">
                    <h2 className="text-xl font-black text-gray-800 tracking-tight">Nearby Camps</h2>
                    {camps.length === 0 ? (
                        <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 text-sm text-gray-400 italic">
                            No upcoming camps found.
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {camps.map(camp => (
                                <div key={camp._id} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm hover:border-blue-100 transition-all group">
                                    <div className="flex gap-4">
                                        <div className="bg-blue-50 w-12 h-12 rounded-2xl flex flex-col items-center justify-center text-blue-600 flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                            <span className="text-[8px] font-black uppercase">{new Date(camp.date).toLocaleString('default', { month: 'short' })}</span>
                                            <span className="text-sm font-black leading-none">{new Date(camp.date).getDate()}</span>
                                        </div>
                                        <div>
                                            <h4 className="font-black text-gray-800 text-sm leading-tight">{camp.title}</h4>
                                            <p className="text-[10px] text-gray-400 font-bold flex items-center gap-1 mt-1">
                                                <MapPin size={10} /> {camp.city}
                                            </p>
                                        </div>
                                    </div>
                                    <Link to="/camps" className="mt-4 w-full block text-center py-2 bg-gray-50 group-hover:bg-blue-50 text-[10px] font-black text-gray-400 group-hover:text-blue-600 rounded-xl transition-all">
                                        VIEW DETAILS
                                    </Link>
                                </div>
                            ))}
                            <Link to="/camps" className="block text-center text-xs font-black text-blue-600 hover:underline">
                                See all upcoming camps →
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// Helper Card Component
const RequestCard = ({ req, isEmergency }) => {
    return (
        <div className={`bg-white p-6 rounded-[2rem] shadow-sm border transition-all relative overflow-hidden group ${isEmergency ? 'border-red-500 ring-4 ring-red-50' : 'border-gray-100 hover:border-red-200 hover:shadow-xl'}`}>
            {isEmergency && <div className="absolute top-0 right-0 bg-red-600 text-white text-[8px] font-black px-4 py-1 rounded-bl-xl tracking-widest animate-pulse">EMERGENCY</div>}

            <div className="flex justify-between items-start mb-4">
                <div className="space-y-1">
                    <span className={`px-3 py-1 text-[9px] font-black uppercase rounded-full tracking-wider ${req.urgency === 'critical' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'}`}>
                        {req.urgency}
                    </span>
                    <h3 className="text-xl font-black text-gray-800 leading-tight group-hover:text-red-600 transition-colors uppercase">{req.hospitalName}</h3>
                </div>
                <div className="bg-red-50 text-red-600 font-black text-2xl w-14 h-14 flex items-center justify-center rounded-2xl shadow-inner border border-red-100/50">
                    {req.bloodType}
                </div>
            </div>

            <div className="space-y-2 text-xs text-gray-500 font-medium mb-6">
                <p className="flex items-center gap-2"><MapPin size={14} className="text-red-400" /> {req.city}</p>
                <p className="flex items-center gap-2"><User size={14} className="text-red-400" /> {req.contactName} • {req.unitsNeeded} Units Needed</p>
                {req.description && <div className="p-3 bg-red-50/50 rounded-2xl text-[10px] text-red-800 italic font-bold">"{req.description}"</div>}
            </div>

            <div className="flex gap-2">
                <a
                    href={`tel:${req.contactPhone}`}
                    className="flex-[2] flex items-center justify-center gap-2 bg-gray-900 text-white font-black py-3 rounded-2xl hover:bg-red-600 active:scale-95 transition-all text-xs shadow-lg"
                >
                    <Phone size={14} /> CONTACT NOW
                </a>
                <button
                    onClick={() => {
                        const text = `🚨 *BLOOD SYNC EMERGENCY* 🚨\n\nNeed *${req.bloodType}* immediately!\nUnits: *${req.unitsNeeded}*\nHospital: *${req.hospitalName}*\nCity: *${req.city}*\nContact: *${req.contactName}* (${req.contactPhone})\n\nPlease share to your WhatsApp status! 🙏`;
                        window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
                    }}
                    className="flex-1 bg-white border-2 border-green-500 text-green-600 font-black py-3 rounded-2xl hover:bg-green-50 active:scale-95 transition-all text-[10px] flex items-center justify-center gap-1 shadow-sm"
                >
                    SHARE
                </button>
            </div>
        </div>
    );
}

export default DonorDashboard;

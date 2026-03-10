import { useState, useEffect } from 'react';
import axios from 'axios';
import { Calendar, MapPin, Phone, Info, Users } from 'lucide-react';

const CampList = () => {
    const [camps, setCamps] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterCity, setFilterCity] = useState('');

    const fetchCamps = async () => {
        setLoading(true);
        try {
            const { data } = await axios.get('/camps', {
                params: { city: filterCity }
            });
            setCamps(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCamps();
    }, [filterCity]);

    return (
        <div className="container mx-auto px-4 py-8 space-y-6">
            <div className="bg-blue-600 text-white p-8 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                    <h1 className="text-3xl font-black flex items-center gap-3">
                        <Users size={36} /> Blood Donation Camps
                    </h1>
                    <p className="mt-2 text-blue-100 font-medium italic">Join a community drive and save multiple lives at once.</p>
                </div>
                <div className="bg-white/10 p-4 rounded-2xl flex items-center gap-4">
                    <MapPin className="text-blue-200" />
                    <input
                        type="text"
                        placeholder="Search City..."
                        className="bg-transparent border-b border-blue-200 outline-none text-white placeholder-blue-300 w-40"
                        value={filterCity}
                        onChange={(e) => setFilterCity(e.target.value)}
                    />
                </div>
            </div>

            {loading ? (
                <div className="text-center py-20 font-bold text-gray-400 animate-pulse">Searching for upcoming camps...</div>
            ) : camps.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-gray-200 text-gray-400">
                    No upcoming camps found in this area. Check back soon!
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {camps.map(camp => (
                        <div key={camp._id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all">
                            <div className="bg-blue-50 p-6 flex justify-between items-start">
                                <div className="bg-white w-14 h-14 rounded-2xl shadow-sm flex flex-col items-center justify-center border border-blue-100">
                                    <span className="text-[10px] font-bold text-gray-400 uppercase">{new Date(camp.date).toLocaleString('default', { month: 'short' })}</span>
                                    <span className="text-xl font-black text-blue-600 leading-none">{new Date(camp.date).getDate()}</span>
                                </div>
                                <div className="text-right text-[10px] font-black uppercase text-blue-400 tracking-widest bg-white px-3 py-1 rounded-full shadow-sm">
                                    Upcoming
                                </div>
                            </div>
                            <div className="p-6 space-y-4">
                                <div>
                                    <h3 className="text-xl font-black text-gray-800 leading-tight">{camp.title}</h3>
                                    <p className="text-sm font-bold text-blue-500">Organized by: {camp.organization}</p>
                                </div>

                                <div className="space-y-2 text-sm text-gray-600">
                                    <p className="flex items-center gap-2"><MapPin size={16} className="text-gray-400" /> {camp.location}, {camp.city}</p>
                                    <p className="flex items-center gap-2"><Calendar size={16} className="text-gray-400" /> {camp.startTime} - {camp.endTime}</p>
                                    {camp.contactPhone && <p className="flex items-center gap-2"><Phone size={16} className="text-gray-400" /> {camp.contactPhone}</p>}
                                </div>

                                {camp.description && (
                                    <div className="p-3 bg-gray-50 rounded-xl flex gap-2 items-start">
                                        <Info size={14} className="text-gray-400 mt-1 flex-shrink-0" />
                                        <p className="text-xs text-gray-500 italic leading-relaxed">{camp.description}</p>
                                    </div>
                                )}

                                <a
                                    href={`tel:${camp.contactPhone}`}
                                    className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white font-bold py-3 rounded-2xl hover:bg-blue-600 transition-all shadow-lg"
                                >
                                    Contact Organizer
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CampList;

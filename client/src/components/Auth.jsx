import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Mail, Phone, Droplet, MapPin } from 'lucide-react';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'donor', // Default
        bloodType: 'O+',
        phone: '',
        city: ''
    });
    const [error, setError] = useState('');
    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            if (isLogin) {
                await login(formData.email, formData.password);
            } else {
                await register(formData);
            }
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Authentication failed');
        }
    };

    return (
        <div className="min-h-screen bg-red-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
                <div className="text-center mb-6">
                    <div className="flex justify-center mb-2">
                        <div className="bg-red-100 p-3 rounded-full">
                            <Droplet className="text-red-600" size={32} />
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">
                        {isLogin ? 'Welcome Back' : 'Join Blood Connector'}
                    </h2>
                    <p className="text-gray-500 text-sm mt-1">
                        {isLogin ? 'Sign in to your account' : 'Connect to save lives'}
                    </p>
                </div>

                {error && (
                    <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm mb-4">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Role Switcher for Signup */}
                    {!isLogin && (
                        <div className="flex p-1 bg-gray-100 rounded-lg mb-4">
                            <button
                                type="button"
                                className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${formData.role === 'donor' ? 'bg-white shadow text-red-600' : 'text-gray-500'}`}
                                onClick={() => setFormData({ ...formData, role: 'donor' })}
                            >
                                Donor
                            </button>
                            <button
                                type="button"
                                className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${formData.role === 'requester' ? 'bg-white shadow text-red-600' : 'text-gray-500'}`}
                                onClick={() => setFormData({ ...formData, role: 'requester' })}
                            >
                                Requester
                            </button>
                            <button
                                type="button"
                                className={`flex-1 py-1 text-[10px] font-bold rounded-md transition-all ${formData.role === 'organization' ? 'bg-white shadow text-red-600' : 'text-gray-500'}`}
                                onClick={() => setFormData({ ...formData, role: 'organization' })}
                            >
                                Organization
                            </button>
                        </div>
                    )}

                    {!isLogin && (
                        <div>
                            <div className="relative">
                                <User className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </div>
                        </div>
                    )}

                    <div>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                            <input
                                type="email"
                                placeholder="Email Address"
                                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
                            <input
                                type="password"
                                placeholder="Password"
                                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    {!isLogin && (
                        <>
                            <div className="grid grid-cols-2 gap-4">
                                {/* Only Donors need blood type immediately, but often requesters know what they need. 
                    Let's simplify: Donor MUST select. Requester can skip (but usually user has a blood type).
                    We'll keep it for both for profile completeness.
                 */}
                                <select
                                    className="w-full p-2 border rounded-lg outline-none bg-white"
                                    value={formData.bloodType}
                                    onChange={(e) => setFormData({ ...formData, bloodType: e.target.value })}
                                >
                                    {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(t => (
                                        <option key={t} value={t}>{t}</option>
                                    ))}
                                </select>

                                <div className="relative">
                                    <MapPin className="absolute left-2 top-2.5 text-gray-400" size={16} />
                                    <input
                                        type="text"
                                        placeholder="City"
                                        className="w-full pl-8 pr-2 py-2 border rounded-lg outline-none"
                                        value={formData.city}
                                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="relative">
                                <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Phone Number"
                                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    required
                                />
                            </div>
                        </>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition duration-200"
                    >
                        {isLogin ? 'Sign In' : (formData.role === 'donor' ? 'Join as Donor' : formData.role === 'requester' ? 'Join as Requester' : 'Register Organization')}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-600">
                    {isLogin ? "New here?" : "Already have an account?"}{' '}
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-red-600 font-semibold hover:underline"
                    >
                        {isLogin ? 'Create Account' : 'Log In'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Auth;

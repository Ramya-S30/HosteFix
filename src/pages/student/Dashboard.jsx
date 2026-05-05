import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Card } from "../../components/ui/Card";
import { AlertCircle, CheckCircle, Clock, List } from "lucide-react";
import { useComplaint } from "../../context/ComplaintContext";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { cn } from "../../utils/cn";
import ComplaintDetailModal from "../../components/complaints/ComplaintDetailModal";

const categoryIcon = (cat) => {
    const map = { Electrical: '⚡', Plumbing: '🚰', Carpentry: '🪑', Cleaning: '🧹', Internet: '📶' };
    return map[cat] || '🛠️';
};

const StudentDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const { complaints, loading, fetchMyComplaints } = useComplaint();
    const [selectedComplaint, setSelectedComplaint] = useState(null);

    useEffect(() => { fetchMyComplaints(); }, [fetchMyComplaints]);

    const stats = [
        { label: "Total", value: complaints.length, icon: List, color: "from-blue-500 to-indigo-600", shadow: "shadow-blue-500/20" },
        { label: "Pending", value: complaints.filter(c => c.status === 'PENDING').length, icon: Clock, color: "from-amber-400 to-orange-500", shadow: "shadow-amber-500/20" },
        { label: "In Progress", value: complaints.filter(c => c.status === 'IN_PROGRESS').length, icon: AlertCircle, color: "from-blue-400 to-cyan-500", shadow: "shadow-blue-500/20" },
        { label: "Resolved", value: complaints.filter(c => c.status === 'RESOLVED').length, icon: CheckCircle, color: "from-emerald-400 to-teal-500", shadow: "shadow-emerald-500/20" },
    ];

    const statusStyle = {
        PENDING: 'bg-amber-500/10 text-amber-600 border border-amber-500/20',
        IN_PROGRESS: 'bg-blue-500/10 text-blue-600 border border-blue-500/20',
        RESOLVED: 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20',
    };

    return (
        <div className="space-y-10 pb-10">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
                <h1 className="text-4xl font-extrabold tracking-tight text-dark-950 dark:text-white mb-2">
                    Welcome, {user?.name?.split(' ')[0]} 👋
                </h1>
                <p className="text-dark-500 dark:text-dark-400 font-medium">
                    {user?.roomNumber ? `Room ${user.roomNumber}` : 'Student Dashboard'} — Track your complaints in real-time.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
                {stats.map((stat, i) => (
                    <Card key={i} hover className="stat-card group relative overflow-hidden">
                        <div className={`absolute -right-6 -top-6 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-all duration-500 rounded-full blur-2xl`} />
                        <div className="flex items-center justify-between relative z-10">
                            <div>
                                <p className="text-[10px] font-bold text-dark-400 dark:text-dark-500 uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                                <h3 className="text-4xl font-extrabold text-dark-900 dark:text-white tracking-tight">{stat.value}</h3>
                            </div>
                            <div className={`p-4 rounded-2xl bg-gradient-to-br ${stat.color} ${stat.shadow} text-white shadow-lg transform transition-transform group-hover:scale-110 group-hover:rotate-3 duration-300`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                        </div>
                    </Card>
                ))}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-extrabold text-dark-900 dark:text-white tracking-tight">Recent Complaints</h2>
                        <button onClick={() => navigate('/student/my-complaints')} className="text-sm font-bold text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1 group">
                            View all <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
                        </button>
                    </div>

                    {loading ? (
                        <div className="space-y-4">
                            {[1, 2, 3].map(i => <div key={i} className="h-20 rounded-3xl bg-dark-100 dark:bg-dark-800 animate-pulse" />)}
                        </div>
                    ) : complaints.length === 0 ? (
                        <div className="text-center py-20 bg-dark-50 dark:bg-dark-900/20 rounded-[3rem] border-2 border-dashed border-dark-200 dark:border-dark-800/50">
                            <p className="text-dark-400 dark:text-dark-500 font-bold">No complaints yet. All good! 🌟</p>
                        </div>
                    ) : (
                        complaints.slice(0, 4).map((complaint, i) => (
                            <motion.div key={complaint.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }} onClick={() => setSelectedComplaint(complaint)}>
                                <Card hover className="flex items-center justify-between p-6 !py-5 cursor-pointer !rounded-3xl border border-dark-100 dark:border-dark-800/50 group">
                                    <div className="flex items-center gap-5">
                                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl bg-dark-50 dark:bg-dark-800 group-hover:scale-110 transition-transform duration-300">
                                            {categoryIcon(complaint.category)}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-dark-900 dark:text-white tracking-tight group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                                {complaint.category} — Room {complaint.roomNumber}
                                            </h4>
                                            <p className="text-sm text-dark-400 dark:text-dark-500 mt-0.5 line-clamp-1">{complaint.description}</p>
                                        </div>
                                    </div>
                                    <span className={cn("px-4 py-1.5 rounded-full text-xs font-bold tracking-wide shadow-sm whitespace-nowrap", statusStyle[complaint.status])}>
                                        {complaint.status.replace('_', ' ')}
                                    </span>
                                </Card>
                            </motion.div>
                        ))
                    )}
                </div>

                <div className="space-y-6">
                    <h2 className="text-2xl font-extrabold text-dark-900 dark:text-white tracking-tight">Quick Action</h2>
                    <Card className="bg-gradient-to-br from-primary-600 via-indigo-700 to-primary-800 text-white !rounded-[2.5rem] p-10 overflow-hidden relative group shadow-2xl shadow-primary-500/30">
                        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                        <div className="relative z-10">
                            <h3 className="text-3xl font-extrabold mb-4 tracking-tight leading-tight">Report an Issue</h3>
                            <p className="mb-10 text-primary-100 font-medium leading-relaxed">
                                Facing a problem in your room? Submit a complaint and our team will resolve it quickly.
                            </p>
                            <button
                                onClick={() => navigate('/student/raise-complaint')}
                                className="w-full py-4 bg-white text-primary-700 font-extrabold rounded-2xl shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 uppercase tracking-widest text-xs"
                            >
                                Raise New Complaint
                            </button>
                        </div>
                    </Card>
                </div>
            </div>

            {selectedComplaint && (
                <ComplaintDetailModal complaint={selectedComplaint} onClose={() => setSelectedComplaint(null)} />
            )}
        </div>
    );
};

export default StudentDashboard;

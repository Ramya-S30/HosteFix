import { useEffect } from "react";
import { Card } from "../../components/ui/Card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useComplaint } from "../../context/ComplaintContext";
import { useTheme } from "../../context/ThemeContext";
import { motion } from "framer-motion";
import { TrendingUp, Users, AlertCircle, CheckCircle2, Clock } from "lucide-react";

const COLORS = ['#FBBF24', '#3B82F6', '#10B981'];

const AdminDashboard = () => {
    const { dashboard, fetchDashboard } = useComplaint();
    const { theme } = useTheme();

    useEffect(() => { fetchDashboard(); }, [fetchDashboard]);

    if (!dashboard) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => <div key={i} className="h-28 rounded-3xl bg-dark-100 dark:bg-dark-800 animate-pulse" />)}
            </div>
        );
    }

    const stats = [
        { label: 'Total Complaints', value: dashboard.totalComplaints, icon: AlertCircle, color: 'text-blue-600', bg: 'bg-blue-500/10' },
        { label: 'Pending', value: dashboard.pending, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-500/10' },
        { label: 'In Progress', value: dashboard.inProgress, icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-500/10' },
        { label: 'Resolved', value: dashboard.resolved, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-500/10' },
        { label: 'Total Students', value: dashboard.totalStudents, icon: Users, color: 'text-rose-600', bg: 'bg-rose-500/10' },
    ];

    const categoryData = Object.entries(dashboard.byCategory || {}).map(([name, value]) => ({ name, value }));
    const pieData = [
        { name: 'Pending', value: dashboard.pending || 0 },
        { name: 'In Progress', value: dashboard.inProgress || 0 },
        { name: 'Resolved', value: dashboard.resolved || 0 },
    ];

    return (
        <div className="space-y-10 pb-20">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                <h1 className="text-4xl font-extrabold tracking-tight text-dark-950 dark:text-white mb-2">Admin Dashboard</h1>
                <p className="text-dark-500 dark:text-dark-400 font-medium">Real-time analytics and complaint management</p>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {stats.map((stat, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                        <Card premium className="!p-6 flex items-center gap-4 hover:scale-105 transition-transform duration-300 cursor-pointer group">
                            <div className={`p-3 ${stat.bg} ${stat.color} rounded-[1.25rem] group-hover:rotate-6 transition-transform duration-300`}>
                                <stat.icon size={22} strokeWidth={2.5} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-dark-400 dark:text-dark-500 uppercase tracking-widest">{stat.label}</p>
                                <p className="text-2xl font-extrabold text-dark-900 dark:text-white">{stat.value}</p>
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Category Bar Chart */}
                <Card premium className="lg:col-span-2">
                    <h3 className="text-lg font-extrabold text-dark-900 dark:text-white mb-8 tracking-tight">Complaints by Category</h3>
                    <div className="h-72 w-full">
                        <ResponsiveContainer width="100%" height="100%" key={theme}>
                            <BarChart data={categoryData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === 'dark' ? '#1e293b' : '#f1f5f9'} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }} />
                                <Tooltip contentStyle={{ borderRadius: '1.25rem', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff' }} />
                                <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>

                {/* Status Pie Chart */}
                <Card premium>
                    <h3 className="text-lg font-extrabold text-dark-900 dark:text-white mb-8 tracking-tight">Status Overview</h3>
                    <div className="h-64 w-full flex items-center justify-center relative">
                        <ResponsiveContainer width="100%" height="100%" key={theme}>
                            <PieChart>
                                <Pie data={pieData} cx="50%" cy="50%" innerRadius={70} outerRadius={95} paddingAngle={8} dataKey="value" stroke="none">
                                    {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} cornerRadius={8} />)}
                                </Pie>
                                <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none' }} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-3xl font-extrabold text-dark-900 dark:text-white">{dashboard.totalComplaints}</span>
                            <span className="text-[10px] font-bold text-dark-400 dark:text-dark-500 uppercase tracking-widest mt-1">Total</span>
                        </div>
                    </div>
                    <div className="space-y-3 mt-6">
                        {pieData.map((entry, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-dark-50 dark:bg-dark-900/50 rounded-xl border border-dark-100 dark:border-dark-800/50">
                                <div className="flex items-center gap-3 font-bold text-xs text-dark-900 dark:text-white uppercase tracking-widest">
                                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                                    {entry.name}
                                </div>
                                <span className="font-mono font-bold text-dark-400">{entry.value}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default AdminDashboard;

import { useState } from "react";
import { Card } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { useComplaint } from "../../context/ComplaintContext";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";

const CATEGORIES = ['Electrical', 'Plumbing', 'Carpentry', 'Cleaning', 'Internet', 'Other'];
const URGENCIES = ['LOW', 'MEDIUM', 'HIGH'];

const urgencyStyle = {
    HIGH: 'bg-rose-500 text-white shadow-lg shadow-rose-500/30',
    MEDIUM: 'bg-amber-500 text-white shadow-lg shadow-amber-500/30',
    LOW: 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30',
};

const RaiseComplaint = () => {
    const { addComplaint } = useComplaint();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [form, setForm] = useState({
        roomNumber: user?.roomNumber || '',
        category: 'Electrical',
        description: '',
        urgency: 'MEDIUM',
    });

    const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.description.trim()) { toast.error("Please provide a description"); return; }
        setIsSubmitting(true);
        try {
            await addComplaint(form);
            navigate('/student/my-complaints');
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to submit complaint");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-10 pb-20">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center">
                <h1 className="text-4xl font-extrabold tracking-tight text-dark-950 dark:text-white mb-3">
                    Raise New Complaint
                </h1>
                <p className="text-dark-500 dark:text-dark-400 font-medium">
                    Describe your issue and we'll get it resolved.
                </p>
            </motion.div>

            <Card premium className="!p-8 sm:!p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl pointer-events-none" />

                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                    {/* Room Number */}
                    <div className="space-y-2">
                        <label className="block text-xs font-bold text-dark-400 dark:text-dark-500 uppercase tracking-widest pl-1">Room Number</label>
                        <input
                            value={form.roomNumber}
                            onChange={set('roomNumber')}
                            placeholder="e.g. A-101"
                            required
                            className="w-full px-5 py-4 rounded-2xl border border-dark-200 dark:border-dark-700 bg-dark-50 dark:bg-dark-900/50 text-dark-900 dark:text-white outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-medium"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Category */}
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-dark-400 dark:text-dark-500 uppercase tracking-widest pl-1">Category</label>
                            <select
                                value={form.category}
                                onChange={set('category')}
                                className="w-full px-5 py-4 rounded-2xl border border-dark-200 dark:border-dark-700 bg-dark-50 dark:bg-dark-900/50 text-dark-900 dark:text-white outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-medium appearance-none cursor-pointer"
                            >
                                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                            </select>
                        </div>

                        {/* Urgency */}
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-dark-400 dark:text-dark-500 uppercase tracking-widest pl-1">Urgency</label>
                            <div className="flex bg-dark-100/50 dark:bg-dark-800/30 p-1.5 rounded-2xl border border-dark-200/50 dark:border-dark-700/50">
                                {URGENCIES.map(u => (
                                    <button
                                        key={u}
                                        type="button"
                                        onClick={() => setForm({ ...form, urgency: u })}
                                        className={`flex-1 py-3 rounded-xl text-xs font-bold tracking-widest uppercase transition-all duration-300 ${
                                            form.urgency === u ? urgencyStyle[u] : 'text-dark-400 dark:text-dark-500 hover:text-dark-700 dark:hover:text-dark-300'
                                        }`}
                                    >
                                        {u}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <label className="block text-xs font-bold text-dark-400 dark:text-dark-500 uppercase tracking-widest pl-1">Description</label>
                        <textarea
                            rows="5"
                            placeholder="Describe the issue in detail..."
                            value={form.description}
                            onChange={set('description')}
                            required
                            className="w-full px-5 py-4 rounded-2xl border border-dark-200 dark:border-dark-700 bg-dark-50 dark:bg-dark-900/50 text-dark-900 dark:text-white outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-medium resize-none placeholder:text-dark-400 dark:placeholder:text-dark-600"
                        />
                    </div>

                    <div className="pt-4">
                        <Button type="submit" isLoading={isSubmitting} className="w-full !rounded-[1.5rem]" size="lg">
                            Submit Complaint
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};

export default RaiseComplaint;

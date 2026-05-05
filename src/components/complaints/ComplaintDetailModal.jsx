import { motion, AnimatePresence } from "framer-motion";
import { X, FileText, Calendar, MapPin, User, AlertTriangle } from "lucide-react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

const statusVariant = {
    PENDING: 'warning',
    IN_PROGRESS: 'info',
    RESOLVED: 'success',
};

const urgencyColor = {
    HIGH: 'text-rose-600 bg-rose-50 border-rose-200',
    MEDIUM: 'text-amber-600 bg-amber-50 border-amber-200',
    LOW: 'text-emerald-600 bg-emerald-50 border-emerald-200',
};

const ComplaintDetailModal = ({ complaint, onClose }) => {
    if (!complaint) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-lg bg-white dark:bg-dark-900 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
                >
                    {/* Header */}
                    <div className="p-6 border-b border-dark-100 dark:border-dark-800 flex justify-between items-start bg-dark-50/50 dark:bg-dark-800/50">
                        <div className="flex-1 pr-8">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                                <span className="font-mono text-xs text-dark-400 bg-dark-100 dark:bg-dark-700 px-2 py-1 rounded">
                                    #{complaint.id}
                                </span>
                                <Badge variant={statusVariant[complaint.status] || 'default'}>
                                    {complaint.status?.replace('_', ' ')}
                                </Badge>
                                {complaint.urgency && (
                                    <span className={`text-xs font-semibold px-2 py-1 rounded border ${urgencyColor[complaint.urgency]}`}>
                                        {complaint.urgency} Urgency
                                    </span>
                                )}
                            </div>
                            <h2 className="text-lg font-bold text-dark-900 dark:text-white">
                                {complaint.category} Issue
                            </h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-xl hover:bg-dark-100 dark:hover:bg-dark-700 text-dark-500 transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Body */}
                    <div className="p-6 overflow-y-auto space-y-5 flex-1">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="flex items-center gap-2 text-dark-500 dark:text-dark-400">
                                <MapPin size={15} className="text-primary-500" />
                                <span>Room: <span className="font-semibold text-dark-900 dark:text-white">{complaint.roomNumber}</span></span>
                            </div>
                            <div className="flex items-center gap-2 text-dark-500 dark:text-dark-400">
                                <FileText size={15} className="text-primary-500" />
                                <span>Category: <span className="font-semibold text-dark-900 dark:text-white">{complaint.category}</span></span>
                            </div>
                            <div className="flex items-center gap-2 text-dark-500 dark:text-dark-400">
                                <User size={15} className="text-primary-500" />
                                <span>Student: <span className="font-semibold text-dark-900 dark:text-white">{complaint.studentName}</span></span>
                            </div>
                            <div className="flex items-center gap-2 text-dark-500 dark:text-dark-400">
                                <Calendar size={15} className="text-primary-500" />
                                <span>Date: <span className="font-semibold text-dark-900 dark:text-white">
                                    {complaint.createdAt ? new Date(complaint.createdAt).toLocaleDateString() : '—'}
                                </span></span>
                            </div>
                        </div>

                        {complaint.assignedAdminName && (
                            <div className="flex items-center gap-2 text-sm p-3 bg-primary-50 dark:bg-primary-900/10 rounded-xl border border-primary-100 dark:border-primary-800/30">
                                <AlertTriangle size={15} className="text-primary-600" />
                                <span className="text-dark-600 dark:text-dark-300">Assigned to: <span className="font-bold text-primary-600">{complaint.assignedAdminName}</span></span>
                            </div>
                        )}

                        <div>
                            <h3 className="text-xs font-bold text-dark-400 dark:text-dark-500 uppercase tracking-widest mb-2">Description</h3>
                            <p className="text-dark-800 dark:text-dark-200 leading-relaxed bg-dark-50 dark:bg-dark-800/50 p-4 rounded-2xl border border-dark-100 dark:border-dark-800 text-sm">
                                {complaint.description}
                            </p>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="p-4 border-t border-dark-100 dark:border-dark-800 bg-dark-50 dark:bg-dark-900 flex justify-end">
                        <Button variant="secondary" onClick={onClose}>Close</Button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default ComplaintDetailModal;

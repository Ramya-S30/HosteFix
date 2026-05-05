import { useState, useEffect } from "react";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { useComplaint } from "../../context/ComplaintContext";
import { Search, Filter, ChevronRight, X, ChevronLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../utils/cn";

const STATUS_COLORS = {
    PENDING: 'warning',
    IN_PROGRESS: 'info',
    RESOLVED: 'success',
};

const FILTERS = ["All", "PENDING", "IN_PROGRESS", "RESOLVED"];

const MyComplaints = () => {
    const { complaints, pagination, loading, fetchMyComplaints } = useComplaint();
    const [filter, setFilter] = useState("All");
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(0);

    useEffect(() => { fetchMyComplaints(page); }, [fetchMyComplaints, page]);

    const filtered = complaints.filter(c => {
        const matchStatus = filter === "All" || c.status === filter;
        const matchSearch = c.category.toLowerCase().includes(search.toLowerCase()) ||
            c.description.toLowerCase().includes(search.toLowerCase()) ||
            c.roomNumber.toLowerCase().includes(search.toLowerCase());
        return matchStatus && matchSearch;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h1 className="text-2xl font-bold text-dark-900 dark:text-white">My Complaints</h1>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search complaints..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="input-field pl-9 pr-8 w-52"
                    />
                    {search && (
                        <button onClick={() => setSearch("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-600">
                            <X size={14} />
                        </button>
                    )}
                </div>
            </div>

            {/* Filter pills */}
            <div className="flex gap-2 flex-wrap">
                {FILTERS.map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={cn(
                            "px-4 py-1.5 rounded-full text-xs font-semibold transition-all shadow-sm",
                            filter === f
                                ? "bg-primary-600 text-white shadow-primary-500/30"
                                : "bg-white dark:bg-dark-800 text-dark-600 dark:text-dark-400 hover:bg-dark-50 dark:hover:bg-dark-700 border border-dark-200 dark:border-dark-700"
                        )}
                    >
                        {f === "All" ? "All" : f.replace('_', ' ')}
                    </button>
                ))}
            </div>

            <div className="space-y-4">
                {loading ? (
                    [...Array(3)].map((_, i) => (
                        <div key={i} className="h-24 rounded-3xl bg-dark-100 dark:bg-dark-800 animate-pulse" />
                    ))
                ) : (
                    <AnimatePresence>
                        {filtered.map((complaint, i) => (
                            <motion.div
                                key={complaint.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ delay: i * 0.04 }}
                            >
                                <Card hover className="group cursor-pointer">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-1 flex-wrap">
                                                <span className="font-mono text-xs text-dark-400">#{complaint.id}</span>
                                                <Badge variant={STATUS_COLORS[complaint.status] || 'default'}>
                                                    {complaint.status.replace('_', ' ')}
                                                </Badge>
                                                <span className="text-xs text-dark-400">• {complaint.category}</span>
                                            </div>
                                            <h3 className="font-semibold text-dark-900 dark:text-white group-hover:text-primary-600 transition-colors">
                                                Room {complaint.roomNumber} — {complaint.category}
                                            </h3>
                                            <p className="text-sm text-dark-500 dark:text-dark-400 mt-1 line-clamp-1">
                                                {complaint.description}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="text-right hidden md:block">
                                                <p className="text-xs font-medium text-dark-500">Urgency</p>
                                                <p className={cn("text-sm font-semibold",
                                                    complaint.urgency === 'HIGH' ? 'text-rose-500' :
                                                    complaint.urgency === 'MEDIUM' ? 'text-amber-500' : 'text-emerald-500'
                                                )}>
                                                    {complaint.urgency}
                                                </p>
                                            </div>
                                            {complaint.assignedAdminName && (
                                                <div className="text-right hidden md:block">
                                                    <p className="text-xs font-medium text-dark-500">Assigned To</p>
                                                    <p className="text-sm font-semibold text-dark-700 dark:text-dark-300">{complaint.assignedAdminName}</p>
                                                </div>
                                            )}
                                            <ChevronRight size={20} className="text-dark-400 group-hover:text-primary-600 transition-colors" />
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                )}

                {!loading && filtered.length === 0 && (
                    <div className="py-16 text-center">
                        <Filter className="w-10 h-10 mx-auto mb-3 text-dark-300 dark:text-dark-600" />
                        <p className="text-dark-500 text-sm">No complaints match your filters.</p>
                    </div>
                )}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 pt-4">
                    <button
                        onClick={() => setPage(p => Math.max(0, p - 1))}
                        disabled={page === 0}
                        className="p-2 rounded-xl border border-dark-200 dark:border-dark-700 disabled:opacity-40 hover:bg-dark-50 dark:hover:bg-dark-800 transition-colors"
                    >
                        <ChevronLeft size={18} />
                    </button>
                    <span className="text-sm font-semibold text-dark-600 dark:text-dark-400">
                        Page {page + 1} of {pagination.totalPages}
                    </span>
                    <button
                        onClick={() => setPage(p => Math.min(pagination.totalPages - 1, p + 1))}
                        disabled={page >= pagination.totalPages - 1}
                        className="p-2 rounded-xl border border-dark-200 dark:border-dark-700 disabled:opacity-40 hover:bg-dark-50 dark:hover:bg-dark-800 transition-colors"
                    >
                        <ChevronRight size={18} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default MyComplaints;

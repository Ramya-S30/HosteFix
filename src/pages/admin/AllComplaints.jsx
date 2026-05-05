import { useState, useEffect } from "react";
import { Card } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { useComplaint } from "../../context/ComplaintContext";
import { Search, X, ClipboardList, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion"; // eslint-disable-line no-unused-vars
import { toast } from "react-hot-toast";

const STATUS_OPTIONS = ['PENDING', 'IN_PROGRESS', 'RESOLVED'];

const statusBadge = (status) => {
    if (status === "RESOLVED") return "success";
    if (status === "IN_PROGRESS") return "info";
    if (status === "PENDING") return "warning";
    return "default";
};

const AllComplaints = () => {
    const { complaints, pagination, loading, fetchAllComplaints, updateStatus } = useComplaint();
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [page, setPage] = useState(0);
    const [updatingId, setUpdatingId] = useState(null);
    const [remarkModal, setRemarkModal] = useState(null); // { id, status }
    const [remark, setRemark] = useState("");

    useEffect(() => { fetchAllComplaints(page); }, [fetchAllComplaints, page]);

    const filtered = complaints.filter(c => {
        const matchStatus = statusFilter === "All" || c.status === statusFilter;
        const matchSearch =
            c.category.toLowerCase().includes(search.toLowerCase()) ||
            c.studentName.toLowerCase().includes(search.toLowerCase()) ||
            c.roomNumber.toLowerCase().includes(search.toLowerCase());
        return matchStatus && matchSearch;
    });

    const handleStatusChange = (id, newStatus) => {
        setRemarkModal({ id, status: newStatus });
        setRemark("");
    };

    const confirmStatusUpdate = async () => {
        if (!remarkModal) return;
        setUpdatingId(remarkModal.id);
        try {
            await updateStatus(remarkModal.id, remarkModal.status, remark);
        } catch {
            toast.error("Failed to update status");
        } finally {
            setUpdatingId(null);
            setRemarkModal(null);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between gap-4">
                <h1 className="text-2xl font-bold text-dark-900 dark:text-white">All Complaints</h1>
                <div className="flex gap-2 flex-wrap">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400 w-4 h-4" />
                        <input
                            placeholder="Search complaints..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-9 pr-8 py-2 rounded-xl border border-dark-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-sm outline-none focus:ring-2 focus:ring-primary-500/20 w-52 transition-all"
                        />
                        {search && (
                            <button onClick={() => setSearch("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-600">
                                <X size={14} />
                            </button>
                        )}
                    </div>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2 rounded-xl border border-dark-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-sm focus:ring-2 focus:ring-primary-500/20 outline-none"
                    >
                        <option value="All">All Status</option>
                        {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                    </select>
                </div>
            </div>

            <Card noPadding className="overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="table-header">
                        <tr>
                            <th className="px-6 py-4">ID</th>
                            <th className="px-6 py-4">Student</th>
                            <th className="px-6 py-4">Room</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Urgency</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Assigned To</th>
                            <th className="px-6 py-4 text-right">Update Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-dark-100 dark:divide-dark-800">
                        {loading ? (
                            [...Array(4)].map((_, i) => (
                                <tr key={i}>
                                    {[...Array(8)].map((_, j) => (
                                        <td key={j} className="px-6 py-4">
                                            <div className="h-4 bg-dark-100 dark:bg-dark-800 rounded animate-pulse" />
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            filtered.map((c) => (
                                <tr key={c.id} className="table-row-hover transition-colors">
                                    <td className="px-6 py-4 font-mono text-xs text-dark-400">#{c.id}</td>
                                    <td className="px-6 py-4 font-medium text-dark-900 dark:text-white">{c.studentName}</td>
                                    <td className="px-6 py-4 text-dark-500">{c.roomNumber}</td>
                                    <td className="px-6 py-4 text-dark-500">{c.category}</td>
                                    <td className="px-6 py-4">
                                        <span className={`text-xs font-bold ${c.urgency === 'HIGH' ? 'text-rose-500' : c.urgency === 'MEDIUM' ? 'text-amber-500' : 'text-emerald-500'}`}>
                                            {c.urgency}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <Badge variant={statusBadge(c.status)}>{c.status.replace('_', ' ')}</Badge>
                                    </td>
                                    <td className="px-6 py-4 text-dark-500 text-xs">{c.assignedAdminName || '—'}</td>
                                    <td className="px-6 py-4 text-right">
                                        <select
                                            value={c.status}
                                            onChange={(e) => handleStatusChange(c.id, e.target.value)}
                                            disabled={updatingId === c.id}
                                            className="px-3 py-1.5 rounded-xl border border-dark-200 dark:border-dark-700 bg-white dark:bg-dark-800 text-xs font-semibold outline-none focus:ring-2 focus:ring-primary-500/20 cursor-pointer disabled:opacity-50"
                                        >
                                            {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                                        </select>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>

                {!loading && filtered.length === 0 && (
                    <div className="text-center py-16">
                        <ClipboardList className="w-8 h-8 mx-auto mb-3 text-dark-400" />
                        <p className="text-dark-500 text-sm">No complaints found</p>
                    </div>
                )}
            </Card>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 pt-2">
                    <button onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0} className="p-2 rounded-xl border border-dark-200 dark:border-dark-700 disabled:opacity-40 hover:bg-dark-50 dark:hover:bg-dark-800 transition-colors">
                        <ChevronLeft size={18} />
                    </button>
                    <span className="text-sm font-semibold text-dark-600 dark:text-dark-400">
                        Page {page + 1} of {pagination.totalPages}
                    </span>
                    <button onClick={() => setPage(p => Math.min(pagination.totalPages - 1, p + 1))} disabled={page >= pagination.totalPages - 1} className="p-2 rounded-xl border border-dark-200 dark:border-dark-700 disabled:opacity-40 hover:bg-dark-50 dark:hover:bg-dark-800 transition-colors">
                        <ChevronRight size={18} />
                    </button>
                </div>
            )}

            {/* Remark Modal */}
            <AnimatePresence>
                {remarkModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
                        onClick={() => setRemarkModal(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white dark:bg-dark-900 rounded-3xl p-8 w-full max-w-md shadow-2xl"
                        >
                            <h3 className="text-xl font-extrabold text-dark-900 dark:text-white mb-2">Update Status</h3>
                            <p className="text-dark-500 text-sm mb-6">
                                Changing to <span className="font-bold text-primary-600">{remarkModal.status.replace('_', ' ')}</span>
                            </p>
                            <textarea
                                rows="3"
                                placeholder="Add a remark (optional)..."
                                value={remark}
                                onChange={(e) => setRemark(e.target.value)}
                                className="w-full px-4 py-3 rounded-2xl border border-dark-200 dark:border-dark-700 bg-dark-50 dark:bg-dark-800 text-dark-900 dark:text-white outline-none focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 transition-all font-medium resize-none mb-6"
                            />
                            <div className="flex gap-3">
                                <button onClick={() => setRemarkModal(null)} className="flex-1 py-3 rounded-2xl border border-dark-200 dark:border-dark-700 text-dark-600 dark:text-dark-400 font-bold text-sm hover:bg-dark-50 dark:hover:bg-dark-800 transition-colors">
                                    Cancel
                                </button>
                                <button onClick={confirmStatusUpdate} className="flex-1 py-3 rounded-2xl bg-primary-600 text-white font-bold text-sm hover:bg-primary-700 transition-colors">
                                    Confirm
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AllComplaints;

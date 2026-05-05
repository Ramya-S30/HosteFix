import { createContext, useContext, useState, useCallback } from "react";
import { toast } from "react-hot-toast";
import {
    createComplaint,
    getMyComplaints,
    getAllComplaints,
    updateComplaintStatus,
    assignComplaint,
    getDashboard,
} from "../services/complaintService";

const ComplaintContext = createContext();

export const useComplaint = () => useContext(ComplaintContext);

export const ComplaintProvider = ({ children }) => {
    const [complaints, setComplaints] = useState([]);
    const [pagination, setPagination] = useState({ totalPages: 0, totalElements: 0, number: 0 });
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchMyComplaints = useCallback(async (page = 0) => {
        setLoading(true);
        try {
            const data = await getMyComplaints(page);
            setComplaints(data.content);
            setPagination({ totalPages: data.totalPages, totalElements: data.totalElements, number: data.number });
        } catch {
            toast.error("Failed to load complaints");
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchAllComplaints = useCallback(async (page = 0) => {
        setLoading(true);
        try {
            const data = await getAllComplaints(page);
            setComplaints(data.content);
            setPagination({ totalPages: data.totalPages, totalElements: data.totalElements, number: data.number });
        } catch {
            toast.error("Failed to load complaints");
        } finally {
            setLoading(false);
        }
    }, []);

    const addComplaint = async (complaintData) => {
        const result = await createComplaint(complaintData);
        toast.success("Complaint submitted successfully!");
        return result;
    };

    const updateStatus = async (id, status, remark = "") => {
        const updated = await updateComplaintStatus(id, status, remark);
        setComplaints(prev => prev.map(c => c.id === id ? updated : c));
        toast.success(`Status updated to ${status}`);
        return updated;
    };

    const assign = async (id, adminId) => {
        const updated = await assignComplaint(id, adminId);
        setComplaints(prev => prev.map(c => c.id === id ? updated : c));
        toast.success("Complaint assigned successfully");
        return updated;
    };

    const fetchDashboard = useCallback(async () => {
        try {
            const data = await getDashboard();
            setDashboard(data);
        } catch {
            toast.error("Failed to load dashboard");
        }
    }, []);

    return (
        <ComplaintContext.Provider value={{
            complaints,
            pagination,
            dashboard,
            loading,
            fetchMyComplaints,
            fetchAllComplaints,
            addComplaint,
            updateStatus,
            assign,
            fetchDashboard,
        }}>
            {children}
        </ComplaintContext.Provider>
    );
};

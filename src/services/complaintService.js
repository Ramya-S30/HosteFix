import api from '../utils/api';

export const createComplaint = async (data) => {
    const res = await api.post('/complaints', data);
    return res.data;
};

export const getMyComplaints = async (page = 0, size = 10) => {
    const res = await api.get(`/complaints/my?page=${page}&size=${size}`);
    return res.data;
};

export const getComplaintById = async (id) => {
    const res = await api.get(`/complaints/${id}`);
    return res.data;
};

// Admin
export const getAllComplaints = async (page = 0, size = 10) => {
    const res = await api.get(`/admin/complaints?page=${page}&size=${size}`);
    return res.data;
};

export const assignComplaint = async (id, adminId) => {
    const res = await api.put(`/admin/complaints/${id}/assign`, { adminId });
    return res.data;
};

export const updateComplaintStatus = async (id, status, remark = '') => {
    const res = await api.put(`/admin/complaints/${id}/status`, { status, remark });
    return res.data;
};

export const getDashboard = async () => {
    const res = await api.get('/admin/dashboard');
    return res.data;
};

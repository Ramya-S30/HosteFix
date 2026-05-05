const Complaint = require('../models/Complaint');

exports.createComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.create({ ...req.body, student: req.user._id, roomNumber: req.user.roomNumber });
        res.status(201).json(complaint);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getMyComplaints = async (req, res) => {
    try {
        const { page = 0, size = 10 } = req.query;
        const total = await Complaint.countDocuments({ student: req.user._id });
        const complaints = await Complaint.find({ student: req.user._id })
            .populate('assignedTo', 'name email')
            .sort({ createdAt: -1 })
            .skip(page * size).limit(Number(size));
        res.json({ content: complaints, totalElements: total, totalPages: Math.ceil(total / size) });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getComplaintById = async (req, res) => {
    try {
        const complaint = await Complaint.findById(req.params.id).populate('student', 'name email roomNumber').populate('assignedTo', 'name email');
        if (!complaint) return res.status(404).json({ message: 'Complaint not found' });
        res.json(complaint);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getAllComplaints = async (req, res) => {
    try {
        const { page = 0, size = 10 } = req.query;
        const total = await Complaint.countDocuments();
        const complaints = await Complaint.find()
            .populate('student', 'name email roomNumber')
            .populate('assignedTo', 'name email')
            .sort({ createdAt: -1 })
            .skip(page * size).limit(Number(size));
        res.json({ content: complaints, totalElements: total, totalPages: Math.ceil(total / size) });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.assignComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            { assignedTo: req.body.adminId, status: 'IN_PROGRESS' },
            { new: true }
        );
        res.json(complaint);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateStatus = async (req, res) => {
    try {
        const { status, remark } = req.body;
        const complaint = await Complaint.findByIdAndUpdate(req.params.id, { status, remark }, { new: true });
        res.json(complaint);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getDashboard = async (req, res) => {
    try {
        const [total, pending, inProgress, resolved, rejected] = await Promise.all([
            Complaint.countDocuments(),
            Complaint.countDocuments({ status: 'PENDING' }),
            Complaint.countDocuments({ status: 'IN_PROGRESS' }),
            Complaint.countDocuments({ status: 'RESOLVED' }),
            Complaint.countDocuments({ status: 'REJECTED' })
        ]);
        const recent = await Complaint.find().populate('student', 'name roomNumber').sort({ createdAt: -1 }).limit(5);
        res.json({ total, pending, inProgress, resolved, rejected, recentComplaints: recent });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

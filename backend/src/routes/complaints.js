const router = require('express').Router();
const { protect, authorize } = require('../middleware/auth');
const {
    createComplaint, getMyComplaints, getComplaintById,
    getAllComplaints, assignComplaint, updateStatus, getDashboard
} = require('../controllers/complaintController');

// Student routes
router.post('/', protect, authorize('STUDENT'), createComplaint);
router.get('/my', protect, authorize('STUDENT'), getMyComplaints);
router.get('/:id', protect, getComplaintById);

// Admin/Warden routes
router.get('/admin/complaints', protect, authorize('ADMIN', 'WARDEN'), getAllComplaints);
router.put('/admin/complaints/:id/assign', protect, authorize('ADMIN', 'WARDEN'), assignComplaint);
router.put('/admin/complaints/:id/status', protect, authorize('ADMIN', 'WARDEN'), updateStatus);
router.get('/admin/dashboard', protect, authorize('ADMIN', 'WARDEN'), getDashboard);

module.exports = router;

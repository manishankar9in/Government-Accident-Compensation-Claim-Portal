const Notification = require('../models/Notification');

// Helper to resolve the user ID safely
const resolveUserId = (req) => {
  return req.user?._id || req.user?.id || null;
};

exports.getMyNotifications = async (req, res) => {
  try {
    const userId = resolveUserId(req);
    if (!userId) {
      // No real DB user yet — return empty list gracefully
      return res.json({ success: true, notifications: [] });
    }
    const notifications = await Notification.find({ userId })
      .sort({ createdAt: -1 })
      .limit(100);
    res.json({ success: true, notifications });
  } catch (err) {
    console.error('Notification fetch error:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch notifications' });
  }
};

exports.markAllAsRead = async (req, res) => {
  try {
    const userId = resolveUserId(req);
    if (!userId) return res.json({ success: true, message: 'No notifications to update' });
    await Notification.updateMany({ userId, isRead: false }, { isRead: true });
    res.json({ success: true, message: 'All notifications marked as read' });
  } catch (err) {
    console.error('Mark read error:', err);
    res.status(500).json({ success: false, message: 'Failed to update notifications' });
  }
};

exports.deleteNotification = async (req, res) => {
  try {
    const userId = resolveUserId(req);
    if (!userId) return res.json({ success: true, message: 'Deleted' });
    await Notification.findOneAndDelete({ _id: req.params.id, userId });
    res.json({ success: true, message: 'Notification deleted' });
  } catch (err) {
    console.error('Delete notification error:', err);
    res.status(500).json({ success: false, message: 'Failed to delete notification' });
  }
};

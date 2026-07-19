import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Bell, CheckCircle2, AlertCircle, Clock, ArrowRight, 
  ShieldCheck, Info, Trash2, MailOpen, Mail, ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { notificationService } from '../../services/notificationService';

const Notifications = () => {
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    try {
      const data = await notificationService.getMyNotifications();
      if (data.success) {
        setNotifications(data.notifications || []);
      }
    } catch (err) {
      console.error('Failed to sync alerts:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAllRead = async () => {
    try {
      await notificationService.markAllAsRead();
      setNotifications(notifications.map(n => ({ ...n, isRead: true })));
    } catch (err) {
      console.error(err);
    }
  };

  const deleteNotification = async (id) => {
    try {
      await notificationService.deleteNotification(id);
      setNotifications(notifications.filter(n => n._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', gap: '16px', color: '#6B7280', fontFamily: "'Inter', sans-serif" }}>
        <Bell size={32} color="#0B3D91" className="animate-bounce" />
        <span style={{ fontSize: '13px', fontWeight: '600' }}>Synchronizing notification relay...</span>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '800px', margin: '0 auto' }}>
      
      {/* Header */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        <div>
          <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>Notification Ledger</h2>
          <p style={{ fontSize: '12px', color: '#6B7280', marginTop: '4px' }}>Ministry tracking alerts and ex-gratia progress updates</p>
        </div>
        <button onClick={markAllRead} disabled={notifications.length === 0}
          style={{ padding: '8px 16px', border: '1px solid #BFDBFE', background: '#F0F4FF', color: '#0B3D91', borderRadius: '8px', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}
        >
          Mark All Read
        </button>
      </div>

      {/* Notifications list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <AnimatePresence mode="popLayout">
          {notifications.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '60px 20px', textAlign: 'center', color: '#9CA3AF' }}
            >
              <MailOpen size={40} style={{ marginBottom: '12px' }} />
              <p style={{ fontSize: '13px', fontWeight: '600' }}>All notifications cleared</p>
            </motion.div>
          ) : (
            notifications.map((n) => {
              const bg = n.type === 'STATUS_UPDATE' ? '#F0FDF4' : n.type === 'DOCUMENT_REQUIRED' ? '#FEF2F2' : '#EFF6FF';
              const border = n.type === 'STATUS_UPDATE' ? '#BBF7D0' : n.type === 'DOCUMENT_REQUIRED' ? '#FECACA' : '#BFDBFE';
              const iconColor = n.type === 'STATUS_UPDATE' ? '#16A34A' : n.type === 'DOCUMENT_REQUIRED' ? '#DC2626' : '#1A73E8';
              return (
                <motion.div layout initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }} key={n._id}
                  style={{ background: 'white', border: `1px solid ${n.isRead ? '#E2E8F0' : border}`, borderRadius: '16px', padding: '20px', display: 'flex', gap: '16px', alignItems: 'flex-start', boxShadow: n.isRead ? 'none' : '0 4px 12px rgba(11,61,145,0.03)', opacity: n.isRead ? 0.7 : 1, position: 'relative' }}
                >
                  <div style={{ width: '40px', height: '40px', background: bg, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {n.type === 'STATUS_UPDATE' ? <CheckCircle2 size={20} color={iconColor} /> :
                     n.type === 'DOCUMENT_REQUIRED' ? <AlertCircle size={20} color={iconColor} /> : <Info size={20} color={iconColor} />}
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <h4 style={{ fontSize: '14px', fontWeight: '700', color: '#0F172A' }}>
                        {n.type === 'STATUS_UPDATE' ? 'Claim Status Updated' : 
                         n.type === 'DOCUMENT_REQUIRED' ? 'Action Required' : 'Portal Alert'}
                      </h4>
                      <span style={{ fontSize: '11px', color: '#9CA3AF' }}>{new Date(n.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p style={{ fontSize: '13px', color: '#4B5563', lineHeight: '1.5' }}>{n.message}</p>
                  </div>

                  <button onClick={() => deleteNotification(n._id)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px', color: '#9CA3AF', transition: 'color 0.15s ease' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#DC2626'}
                    onMouseLeave={e => e.currentTarget.style.color = '#9CA3AF'}
                  >
                    <Trash2 size={15} />
                  </button>

                  {!n.isRead && (
                    <div style={{ position: 'absolute', top: '10px', left: '10px', width: '6px', height: '6px', background: '#0B3D91', borderRadius: '50%' }} />
                  )}
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>

      {/* Footer Info */}
      <div style={{ background: '#0F172A', borderRadius: '16px', padding: '24px', color: 'white', textAlign: 'center' }}>
        <ShieldCheck size={28} color="#16A34A" style={{ margin: '0 auto 12px' }} />
        <h4 style={{ fontSize: '13px', fontWeight: '800', color: 'white', marginBottom: '4px' }}>Official Portal Broadcast</h4>
        <p style={{ fontSize: '11px', color: '#94A3B8', lineHeight: '1.6', maxWidth: '420px', margin: '0 auto' }}>
          Alert logs are certified by the National Accident Compensation Informatics Center. Data is transmitted end-to-end securely.
        </p>
      </div>

    </div>
  );
};

export default Notifications;

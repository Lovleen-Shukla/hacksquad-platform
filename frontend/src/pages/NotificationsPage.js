// src/pages/NotificationsPage.js
import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Bell, Mail, MailOpen, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';
import Button from '../components/Common/Button';
import Loader from '../components/Common/Loader';
import { notificationsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { formatDistanceToNow, format } from 'date-fns';
import { Link } from 'react-router-dom';

const NotificationsPage = () => {
  const { refreshUnreadCount } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 1,
  });

  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        page: pagination.page,
        limit: pagination.limit,
      };
      if (filter === 'unread') params.isRead = false;
      else if (filter === 'read') params.isRead = true;

      const response = await notificationsAPI.getNotifications(params);
      setNotifications(response.data.notifications);
      setPagination(response.data.pagination);
    } catch (err) {
      console.error('Failed to fetch notifications:', err);
      setError('Failed to load notifications. Please try again.');
      toast.error('Failed to load notifications.');
    } finally {
      setLoading(false);
    }
  }, [filter, pagination.page, pagination.limit]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const handleMarkAsRead = async (id) => {
    try {
      await notificationsAPI.markAsRead(id);
      toast.success('Marked as read');
      fetchNotifications();
      refreshUnreadCount();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to mark notification as read.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await notificationsAPI.deleteNotification(id);
      toast.success('Notification removed');
      fetchNotifications();
      refreshUnreadCount();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to delete notification.');
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await notificationsAPI.markAllAsRead();
      toast.success('All notifications marked as read!');
      fetchNotifications();
      refreshUnreadCount();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to mark all notifications as read.');
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.pages) {
      setPagination(prev => ({ ...prev, page: newPage }));
    }
  };

  const getNotificationLink = (notif) => {
    if (notif.actionUrl) return notif.actionUrl;
    if (notif.data?.teamId) return `/teams/${notif.data.teamId}`;
    return '/dashboard';
  };

  return (
    <div className="min-h-screen bg-[#080b11] pt-28 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent mb-8 font-heading flex items-center gap-3 tracking-tight"
        >
          <Bell className="h-9 w-9 text-accent filter drop-shadow-[0_0_8px_rgba(244,63,94,0.4)]" />
          Notifications
        </motion.h1>

        {/* Filter and Action Bar */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="bg-slate-900/40 backdrop-blur-md rounded-2xl p-5 mb-8 shadow-xl border border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <div className="flex space-x-2">
            {['all', 'unread', 'read'].map((item) => (
              <Button
                key={item}
                variant={filter === item ? 'primary' : 'secondary'}
                onClick={() => {
                  setFilter(item);
                  setPagination(prev => ({ ...prev, page: 1 }));
                }}
                className="px-4 py-2 text-sm capitalize"
              >
                {item}
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            onClick={handleMarkAllAsRead}
            icon={MailOpen}
            className="px-4 py-2 text-sm border-white/10"
          >
            Mark All Read
          </Button>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-14">
            <Loader size={48} color="text-primary" />
          </div>
        ) : error ? (
          <div className="text-center text-red-400 text-lg py-10">
            <p>{error}</p>
            <Button onClick={fetchNotifications} className="mt-4 mx-auto">Reload Notifications</Button>
          </div>
        ) : notifications.length === 0 ? (
          <div className="text-center text-mutedtext py-14 bg-slate-900/40 backdrop-blur-md rounded-2xl p-8 border border-white/5">
            <Bell className="h-14 w-14 text-slate-600 mx-auto mb-4" />
            <p className="text-lg font-medium text-slate-300">No notifications found.</p>
            {filter !== 'all' && (
              <Button variant="outline" onClick={() => setFilter('all')} className="mt-5 mx-auto">
                View All Notifications
              </Button>
            )}
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {notifications.map((notif) => (
                <motion.div
                  key={notif._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={`backdrop-blur-md rounded-2xl p-5 shadow-lg border transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    notif.isRead
                      ? 'bg-slate-900/40 border-white/5 hover:border-white/15'
                      : 'bg-primary/10 border-primary/40 hover:border-primary/60'
                  }`}
                >
                  <Link to={getNotificationLink(notif)} className="flex-grow flex items-start gap-4 min-w-0">
                    <div className={`p-2.5 rounded-xl flex-shrink-0 ${notif.isRead ? 'bg-white/5 text-slate-500' : 'bg-primary/20 text-primary'}`}>
                      {notif.isRead ? <MailOpen className="h-5 w-5" /> : <Mail className="h-5 w-5" />}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-base font-bold text-white">{notif.title}</h3>
                        {!notif.isRead && (
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-accent/20 text-accent border border-accent/30">
                            New
                          </span>
                        )}
                      </div>
                      <p className="text-slate-300 text-sm mt-1 leading-relaxed">{notif.message}</p>
                      <p className="text-slate-500 text-xs mt-2">
                        {formatDistanceToNow(new Date(notif.createdAt), { addSuffix: true })} • {format(new Date(notif.createdAt), 'MMM d, yyyy')}
                      </p>
                    </div>
                  </Link>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {!notif.isRead && (
                      <Button
                        variant="outline"
                        onClick={() => handleMarkAsRead(notif._id)}
                        className="px-3 py-1.5 text-xs border-white/10"
                      >
                        Mark Read
                      </Button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDelete(notif._id)}
                      className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                      title="Delete notification"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {pagination.pages > 1 && (
              <div className="flex justify-center items-center space-x-4 mt-10">
                <Button
                  onClick={() => handlePageChange(pagination.page - 1)}
                  disabled={pagination.page === 1}
                  variant="secondary"
                  icon={ChevronLeft}
                >
                  Previous
                </Button>
                <span className="text-lighttext text-sm font-medium">
                  Page {pagination.page} of {pagination.pages}
                </span>
                <Button
                  onClick={() => handlePageChange(pagination.page + 1)}
                  disabled={pagination.page === pagination.pages}
                  variant="secondary"
                  icon={ChevronRight}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;

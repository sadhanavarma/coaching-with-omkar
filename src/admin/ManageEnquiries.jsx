import React, { useEffect, useMemo, useState } from 'react';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import {
  Search,
  Eye,
  MailOpen,
  Mail,
  Phone,
  MessageCircle,
  Clock,
  Target,
  Trash2,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import {
  fetchAllEnquiries,
  markEnquiryAsRead,
  toggleEnquiryReadStatus,
  updateEnquiryStatus,
  updateEnquiryNotes,
  deleteEnquiry,
} from '../services/enquiryService';
import { ENQUIRY_STATUSES, ENQUIRY_STATUS_STYLES } from '../utils/constants';
import { formatDateTime } from '../utils/formatters';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { useToast } from '../hooks/useToast';

const ManageEnquiries = () => {
  const outletCtx = useOutletContext() || {};
  const [searchParams, setSearchParams] = useSearchParams();
  const toast = useToast();

  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [readFilter, setReadFilter] = useState('all'); // 'all' | 'unread' | 'read'
  const [statusFilter, setStatusFilter] = useState('all');

  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [savingNotes, setSavingNotes] = useState(false);

  const loadEnquiries = async () => {
    setLoading(true);
    try {
      const list = await fetchAllEnquiries();
      setEnquiries(list);
      return list;
    } catch (error) {
      toast.error(error?.message || 'Failed to load enquiries.');
      return [];
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnquiries().then((list) => {
      const openId = searchParams.get('open');
      if (openId && list.length > 0) {
        const target = list.find((e) => e.id === openId);
        if (target) handleOpenEnquiry(target);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * Open enquiry details:
   * - Automatically mark as Read
   * - Record viewedAt timestamp in Firestore
   * - Show visible Read badge
   */
  const handleOpenEnquiry = async (enquiry) => {
    setSelectedEnquiry(enquiry);
    setNotesDraft(enquiry.adminNotes || '');

    if (!enquiry.isRead) {
      const nowIso = new Date().toISOString();
      // Optimistically update UI immediately
      const updatedLocal = { ...enquiry, isRead: true, viewedAt: nowIso };
      setSelectedEnquiry(updatedLocal);
      setEnquiries((prev) =>
        prev.map((item) => (item.id === enquiry.id ? updatedLocal : item))
      );

      try {
        await markEnquiryAsRead(enquiry.id);
        if (outletCtx.refreshUnread) outletCtx.refreshUnread();
      } catch (err) {
        toast.error('Could not record Read status in Firestore.');
      }
    }
  };

  const handleCloseModal = () => {
    setSelectedEnquiry(null);
    if (searchParams.has('open')) {
      setSearchParams({});
    }
  };

  const handleToggleRead = async (enquiry, nextRead) => {
    try {
      await toggleEnquiryReadStatus(enquiry.id, nextRead);
      const nextViewedAt = nextRead ? new Date().toISOString() : enquiry.viewedAt;
      setEnquiries((prev) =>
        prev.map((item) =>
          item.id === enquiry.id
            ? { ...item, isRead: nextRead, viewedAt: nextViewedAt }
            : item
        )
      );
      if (selectedEnquiry?.id === enquiry.id) {
        setSelectedEnquiry((prev) => ({
          ...prev,
          isRead: nextRead,
          viewedAt: nextViewedAt,
        }));
      }
      if (outletCtx.refreshUnread) outletCtx.refreshUnread();
      toast.success(nextRead ? 'Marked enquiry as Read.' : 'Marked enquiry as Unread.');
    } catch {
      toast.error('Failed to update read status.');
    }
  };

  const handleStatusChange = async (enquiryId, nextStatus) => {
    try {
      await updateEnquiryStatus(enquiryId, nextStatus);
      setEnquiries((prev) =>
        prev.map((item) => (item.id === enquiryId ? { ...item, status: nextStatus } : item))
      );
      if (selectedEnquiry?.id === enquiryId) {
        setSelectedEnquiry((prev) => ({ ...prev, status: nextStatus }));
      }
      toast.success(`Enquiry status updated to "${nextStatus}".`);
    } catch {
      toast.error('Failed to update enquiry status.');
    }
  };

  const handleSaveNotes = async () => {
    if (!selectedEnquiry) return;
    setSavingNotes(true);
    try {
      await updateEnquiryNotes(selectedEnquiry.id, notesDraft);
      setEnquiries((prev) =>
        prev.map((item) =>
          item.id === selectedEnquiry.id ? { ...item, adminNotes: notesDraft } : item
        )
      );
      setSelectedEnquiry((prev) => ({ ...prev, adminNotes: notesDraft }));
      toast.success('Admin notes saved.');
    } catch {
      toast.error('Failed to save admin notes.');
    } finally {
      setSavingNotes(false);
    }
  };

  const handleDelete = async (enquiryId) => {
    if (!window.confirm('Are you sure you want to permanently delete this enquiry?')) {
      return;
    }
    try {
      await deleteEnquiry(enquiryId);
      setEnquiries((prev) => prev.filter((item) => item.id !== enquiryId));
      if (selectedEnquiry?.id === enquiryId) handleCloseModal();
      if (outletCtx.refreshUnread) outletCtx.refreshUnread();
      toast.success('Enquiry deleted.');
    } catch {
      toast.error('Failed to delete enquiry.');
    }
  };

  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      if (readFilter === 'unread' && item.isRead) return false;
      if (readFilter === 'read' && !item.isRead) return false;
      if (statusFilter !== 'all' && (item.status || 'New') !== statusFilter) return false;

      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const haystack = [
          item.fullName,
          item.phone,
          item.email,
          item.fitnessGoal,
          item.preferredTime,
          item.message,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });
  }, [enquiries, readFilter, statusFilter, searchTerm]);

  const unreadTotal = enquiries.filter((e) => !e.isRead).length;
  const readTotal = enquiries.filter((e) => e.isRead).length;

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h2>Enquiry Management</h2>
          <p>
            Review client consultation enquiries, track read status, and update follow-up progress.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <Badge variant="gold">Unread: {unreadTotal}</Badge>
          <Badge variant="olive">Read: {readTotal}</Badge>
          <Button variant="outline" size="sm" icon={<RefreshCw size={14} />} onClick={loadEnquiries}>
            Refresh
          </Button>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="admin-toolbar">
        <div className="admin-search-box">
          <Search size={17} className="admin-search-box__icon" />
          <input
            type="text"
            placeholder="Search by name, phone, email, goal, or message..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <select
          className="form-select"
          style={{ width: 'auto', minWidth: 150, padding: '0.7rem 0.9rem' }}
          value={readFilter}
          onChange={(e) => setReadFilter(e.target.value)}
          aria-label="Filter by read status"
        >
          <option value="all">All Read States</option>
          <option value="unread">Unread Only</option>
          <option value="read">Read Only</option>
        </select>

        <select
          className="form-select"
          style={{ width: 'auto', minWidth: 170, padding: '0.7rem 0.9rem' }}
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by workflow status"
        >
          <option value="all">All Statuses</option>
          {ENQUIRY_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {/* Enquiries Table */}
      <div className="admin-panel">
        {loading ? (
          <Loader message="Loading customer enquiries..." />
        ) : filteredEnquiries.length === 0 ? (
          <div className="admin-panel__body" style={{ textAlign: 'center', padding: '3.5rem 1.5rem' }}>
            <p style={{ color: 'var(--text-muted)' }}>
              No enquiries match your current search or filter criteria.
            </p>
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Client Details</th>
                  <th>Fitness Goal</th>
                  <th>Preferred Time</th>
                  <th>Read Status</th>
                  <th>Workflow Status</th>
                  <th>Submitted</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEnquiries.map((enquiry) => {
                  const statusStyle =
                    ENQUIRY_STATUS_STYLES[enquiry.status] || ENQUIRY_STATUS_STYLES.New;
                  return (
                    <tr key={enquiry.id} className={!enquiry.isRead ? 'is-unread' : ''}>
                      <td>
                        <div style={{ fontWeight: enquiry.isRead ? 500 : 700 }}>
                          {enquiry.fullName}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          {enquiry.phone}
                          {enquiry.email ? ` • ${enquiry.email}` : ''}
                        </div>
                      </td>
                      <td style={{ fontWeight: 500 }}>{enquiry.fitnessGoal}</td>
                      <td style={{ fontSize: '0.85rem' }}>{enquiry.preferredTime}</td>
                      <td>
                        {enquiry.isRead ? (
                          <Badge variant="olive" size="sm">
                            <CheckCircle2 size={12} /> Read
                          </Badge>
                        ) : (
                          <Badge variant="gold" size="sm">Unread</Badge>
                        )}
                      </td>
                      <td>
                        <select
                          value={enquiry.status || 'New'}
                          onChange={(e) => handleStatusChange(enquiry.id, e.target.value)}
                          style={{
                            padding: '0.32rem 0.65rem',
                            borderRadius: 999,
                            fontSize: '0.76rem',
                            fontWeight: 700,
                            background: statusStyle.bg,
                            color: statusStyle.color,
                            border: `1px solid ${statusStyle.border}`,
                            cursor: 'pointer',
                          }}
                          aria-label={`Change status for ${enquiry.fullName}`}
                        >
                          {ENQUIRY_STATUSES.map((st) => (
                            <option key={st} value={st} style={{ background: '#FFFFFF', color: '#1F1D19' }}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {formatDateTime(enquiry.createdAt)}
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                          <Button
                            variant="outline"
                            size="sm"
                            icon={<Eye size={14} />}
                            onClick={() => handleOpenEnquiry(enquiry)}
                          >
                            View
                          </Button>
                          <button
                            type="button"
                            onClick={() => handleToggleRead(enquiry, !enquiry.isRead)}
                            title={enquiry.isRead ? 'Mark as Unread' : 'Mark as Read'}
                            style={{
                              padding: '0.45rem',
                              borderRadius: 'var(--radius-sm)',
                              border: '1px solid var(--border-light)',
                              color: 'var(--text-secondary)',
                              background: '#FFFFFF',
                            }}
                          >
                            {enquiry.isRead ? <Mail size={15} /> : <MailOpen size={15} />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Individual Enquiry Detail Modal */}
      <Modal
        isOpen={Boolean(selectedEnquiry)}
        onClose={handleCloseModal}
        title="Enquiry Details"
        maxWidth="660px"
      >
        {selectedEnquiry && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
            {/* Visible Read Badge + Timestamp Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.75rem',
                padding: '0.9rem 1.1rem',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-light)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                {selectedEnquiry.isRead ? (
                  <Badge variant="olive">
                    <CheckCircle2 size={13} /> Read
                  </Badge>
                ) : (
                  <Badge variant="gold">Unread</Badge>
                )}
                {selectedEnquiry.viewedAt && (
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Viewed: {formatDateTime(selectedEnquiry.viewedAt)}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => handleToggleRead(selectedEnquiry, !selectedEnquiry.isRead)}
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: 'var(--gold-700)',
                }}
              >
                {selectedEnquiry.isRead ? 'Mark as Unread' : 'Mark as Read'}
              </button>
            </div>

            {/* Client Information Grid */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1rem',
              }}
            >
              <div style={{ padding: '0.95rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 700 }}>
                  Full Name
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem', marginTop: 4 }}>
                  {selectedEnquiry.fullName}
                </div>
              </div>

              <div style={{ padding: '0.95rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 700 }}>
                  Phone Number
                </div>
                <div style={{ fontWeight: 600, marginTop: 4 }}>
                  <a href={`tel:${selectedEnquiry.phone}`}>{selectedEnquiry.phone}</a>
                </div>
              </div>

              <div style={{ padding: '0.95rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 700 }}>
                  Email
                </div>
                <div style={{ marginTop: 4, fontSize: '0.92rem' }}>
                  {selectedEnquiry.email || 'Not provided'}
                </div>
              </div>

              <div style={{ padding: '0.95rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 700 }}>
                  Submitted On
                </div>
                <div style={{ marginTop: 4, fontSize: '0.9rem' }}>
                  {formatDateTime(selectedEnquiry.createdAt)}
                </div>
              </div>

              <div style={{ padding: '0.95rem', border: '1px solid var(--border-gold)', borderRadius: 'var(--radius-sm)', background: 'var(--gold-50)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--gold-700)', fontWeight: 700 }}>
                  <Target size={13} /> Fitness Goal
                </div>
                <div style={{ fontWeight: 700, marginTop: 4 }}>{selectedEnquiry.fitnessGoal}</div>
              </div>

              <div style={{ padding: '0.95rem', border: '1px solid var(--border-olive)', borderRadius: 'var(--radius-sm)', background: 'var(--olive-50)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--olive-700)', fontWeight: 700 }}>
                  <Clock size={13} /> Preferred Time
                </div>
                <div style={{ fontWeight: 700, marginTop: 4 }}>{selectedEnquiry.preferredTime}</div>
              </div>
            </div>

            {/* Submitted Message */}
            <div
              style={{
                padding: '1.15rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-light)',
                background: '#FCFBF8',
              }}
            >
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '0.45rem' }}>
                Customer Message
              </div>
              <p style={{ color: 'var(--text-primary)', whiteSpace: 'pre-wrap', lineHeight: 1.7 }}>
                {selectedEnquiry.message}
              </p>
            </div>

            {/* Workflow Status Selector */}
            <div className="form-group">
              <label className="form-label">Enquiry Status</label>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {ENQUIRY_STATUSES.map((status) => {
                  const isActive = (selectedEnquiry.status || 'New') === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => handleStatusChange(selectedEnquiry.id, status)}
                      style={{
                        padding: '0.48rem 0.95rem',
                        borderRadius: 999,
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        border: isActive ? '1.5px solid var(--gold-500)' : '1px solid var(--border-light)',
                        background: isActive ? 'var(--gradient-gold)' : '#FFFFFF',
                        color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                      }}
                    >
                      {status}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Admin Notes */}
            <div className="form-group">
              <label className="form-label" htmlFor="admin-notes">
                Internal Follow-Up Notes
              </label>
              <textarea
                id="admin-notes"
                className="form-textarea"
                style={{ minHeight: 85 }}
                placeholder="Add call notes, trial date, or locality details..."
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
              />
              <div>
                <Button variant="outline" size="sm" loading={savingNotes} onClick={handleSaveNotes}>
                  Save Notes
                </Button>
              </div>
            </div>

            {/* Quick Contact & Delete Actions */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.75rem',
                paddingTop: '1rem',
                borderTop: '1px solid var(--border-light)',
              }}
            >
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                <a
                  href={`tel:${selectedEnquiry.phone}`}
                  className="luxury-btn luxury-btn--outline luxury-btn--sm"
                >
                  <Phone size={14} /> Call Client
                </a>
                <a
                  href={buildWhatsAppUrl(
                    selectedEnquiry.phone,
                    `Hello ${selectedEnquiry.fullName}, thank you for contacting COACHING WITH OMKAR regarding ${selectedEnquiry.fitnessGoal} personal training at home in Mumbai.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="luxury-btn luxury-btn--olive luxury-btn--sm"
                >
                  <MessageCircle size={14} /> Reply on WhatsApp
                </a>
              </div>

              <Button
                variant="danger"
                size="sm"
                icon={<Trash2 size={14} />}
                onClick={() => handleDelete(selectedEnquiry.id)}
              >
                Delete
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ManageEnquiries;

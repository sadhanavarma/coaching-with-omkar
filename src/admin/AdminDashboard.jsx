import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MessageSquare,
  MailOpen,
  BellRing,
  Images,
  Star,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Loader from '../components/common/Loader';
import { fetchAllEnquiries } from '../services/enquiryService';
import { fetchAllGalleryAdmin } from '../services/galleryService';
import { fetchAllTestimonialsAdmin } from '../services/testimonialsService';
import { formatDateTime } from '../utils/formatters';
import { ENQUIRY_STATUS_STYLES } from '../utils/constants';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalEnquiries: 0,
    newEnquiries: 0,
    readEnquiries: 0,
    totalGallery: 0,
    totalTestimonials: 0,
  });
  const [recentEnquiries, setRecentEnquiries] = useState([]);

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const [enquiries, gallery, testimonials] = await Promise.all([
        fetchAllEnquiries(),
        fetchAllGalleryAdmin(),
        fetchAllTestimonialsAdmin(),
      ]);

      const newCount = enquiries.filter((e) => !e.isRead || e.status === 'New').length;
      const readCount = enquiries.filter((e) => e.isRead === true).length;

      setStats({
        totalEnquiries: enquiries.length,
        newEnquiries: newCount,
        readEnquiries: readCount,
        totalGallery: gallery.length,
        totalTestimonials: testimonials.length,
      });
      setRecentEnquiries(enquiries.slice(0, 6));
    } catch (error) {
      console.error('Error loading dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return <Loader message="Loading dashboard overview..." />;
  }

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h2>Welcome Back</h2>
          <p>Live overview of COACHING WITH OMKAR client enquiries, media gallery, and reviews.</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          icon={<RefreshCw size={14} />}
          onClick={loadDashboard}
        >
          Refresh
        </Button>
      </div>

      {/* Required 5 Key Metrics */}
      <div className="admin-stat-grid">
        <div className="admin-stat-card">
          <div>
            <div className="admin-stat-card__label">Total Enquiries</div>
            <div className="admin-stat-card__number">{stats.totalEnquiries}</div>
          </div>
          <div className="admin-stat-card__icon-wrap">
            <MessageSquare size={22} />
          </div>
        </div>

        <div className="admin-stat-card">
          <div>
            <div className="admin-stat-card__label">New Enquiries</div>
            <div className="admin-stat-card__number">{stats.newEnquiries}</div>
          </div>
          <div className="admin-stat-card__icon-wrap">
            <BellRing size={22} />
          </div>
        </div>

        <div className="admin-stat-card">
          <div>
            <div className="admin-stat-card__label">Read Enquiries</div>
            <div className="admin-stat-card__number">{stats.readEnquiries}</div>
          </div>
          <div className="admin-stat-card__icon-wrap admin-stat-card__icon-wrap--olive">
            <MailOpen size={22} />
          </div>
        </div>

        <div className="admin-stat-card">
          <div>
            <div className="admin-stat-card__label">Total Gallery Items</div>
            <div className="admin-stat-card__number">{stats.totalGallery}</div>
          </div>
          <div className="admin-stat-card__icon-wrap">
            <Images size={22} />
          </div>
        </div>

        <div className="admin-stat-card">
          <div>
            <div className="admin-stat-card__label">Total Testimonials</div>
            <div className="admin-stat-card__number">{stats.totalTestimonials}</div>
          </div>
          <div className="admin-stat-card__icon-wrap admin-stat-card__icon-wrap--olive">
            <Star size={22} />
          </div>
        </div>
      </div>

      {/* Recent Enquiries Panel */}
      <div className="admin-panel">
        <div className="admin-panel__header">
          <div>
            <h3 style={{ fontSize: '1.4rem' }}>Recent Enquiries</h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              Latest client consultation requests submitted through the website.
            </p>
          </div>
          <Link to="/admin/enquiries" className="luxury-btn luxury-btn--outline luxury-btn--sm">
            Manage All Enquiries <ArrowRight size={14} />
          </Link>
        </div>

        {recentEnquiries.length === 0 ? (
          <div className="admin-panel__body" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
            <p style={{ color: 'var(--text-muted)' }}>
              No customer enquiries yet. Enquiries submitted via the Contact page will appear here.
            </p>
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Fitness Goal</th>
                  <th>Preferred Time</th>
                  <th>Read State</th>
                  <th>Status</th>
                  <th>Received</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {recentEnquiries.map((enquiry) => {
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
                        </div>
                      </td>
                      <td>{enquiry.fitnessGoal}</td>
                      <td style={{ fontSize: '0.85rem' }}>{enquiry.preferredTime}</td>
                      <td>
                        {enquiry.isRead ? (
                          <Badge variant="olive" size="sm">Read</Badge>
                        ) : (
                          <Badge variant="gold" size="sm">Unread</Badge>
                        )}
                      </td>
                      <td>
                        <span
                          style={{
                            padding: '0.24rem 0.65rem',
                            borderRadius: 999,
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            background: statusStyle.bg,
                            color: statusStyle.color,
                            border: `1px solid ${statusStyle.border}`,
                          }}
                        >
                          {enquiry.status || 'New'}
                        </span>
                      </td>
                      <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                        {formatDateTime(enquiry.createdAt)}
                      </td>
                      <td>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => navigate(`/admin/enquiries?open=${enquiry.id}`)}
                        >
                          Open
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

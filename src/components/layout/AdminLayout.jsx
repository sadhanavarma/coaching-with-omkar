import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquare,
  Dumbbell,
  Award,
  Images,
  Star,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { fetchAllEnquiries } from '../../services/enquiryService';
import '../../styles/admin.css';

const NAV_ITEMS = [
  { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Enquiries', path: '/admin/enquiries', icon: MessageSquare, showBadge: true },
  { name: 'Services', path: '/admin/services', icon: Dumbbell },
  { name: 'Results', path: '/admin/results', icon: Award },
  { name: 'Gallery', path: '/admin/gallery', icon: Images },
  { name: 'Testimonials', path: '/admin/testimonials', icon: Star },
  { name: 'Website Settings', path: '/admin/settings', icon: Settings },
];

const PAGE_TITLES = {
  '/admin/dashboard': 'Dashboard Overview',
  '/admin/enquiries': 'Enquiry Management',
  '/admin/services': 'Services Management',
  '/admin/results': 'Results & Achievements',
  '/admin/gallery': 'Gallery Management',
  '/admin/testimonials': 'Testimonials Management',
  '/admin/settings': 'Website Settings',
};

const AdminLayout = () => {
  const { logout, currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    let active = true;
    const loadUnread = async () => {
      try {
        const list = await fetchAllEnquiries();
        if (active) {
          setUnreadCount(list.filter((e) => !e.isRead).length);
        }
      } catch {
        // Ignore silent badge fetch errors
      }
    };
    loadUnread();
    return () => {
      active = false;
    };
  }, [location.pathname]);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login', { replace: true });
  };

  const pageTitle = PAGE_TITLES[location.pathname] || 'Admin Console';

  return (
    <div className="admin-layout">
      {sidebarOpen && (
        <div
          className="admin-sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Light Luxury Champagne Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'admin-sidebar--open' : ''}`}>
        <div className="admin-sidebar__header">
          <div className="admin-sidebar__brand-wrap">
            <div className="admin-sidebar__monogram">OF</div>
            <div>
              <div className="admin-sidebar__brand-name">COACHING WITH OMKAR</div>
              <div className="admin-sidebar__brand-badge">Admin Portal</div>
            </div>
          </div>
          <button
            className="admin-sidebar__close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="admin-sidebar__nav" aria-label="Admin Navigation">
          <div className="admin-sidebar__nav-heading">Management</div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `admin-sidebar__link ${isActive ? 'admin-sidebar__link--active' : ''}`
                }
              >
                <Icon size={18} />
                <span>{item.name}</span>
                {item.showBadge && unreadCount > 0 && (
                  <span className="admin-sidebar__badge">{unreadCount}</span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="admin-sidebar__footer">
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="admin-sidebar__link"
            style={{ color: 'var(--olive-600)' }}
          >
            <ExternalLink size={17} />
            <span>View Live Website</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="admin-sidebar__link"
            style={{
              color: 'var(--status-danger-text)',
              width: '100%',
              justifyContent: 'flex-start',
            }}
          >
            <LogOut size={17} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-topbar__left">
            <button
              className="admin-topbar__menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
            <h1 className="admin-topbar__title">{pageTitle}</h1>
          </div>

          <div className="admin-topbar__actions">
            <div className="admin-user-pill">
              <span className="admin-user-pill__dot" />
              <span>{currentUser?.email || 'Admin'}</span>
            </div>
          </div>
        </header>

        <main className="admin-content">
          <Outlet context={{ refreshUnread: async () => {
            try {
              const list = await fetchAllEnquiries();
              setUnreadCount(list.filter((e) => !e.isRead).length);
            } catch {
              // ignore
            }
          } }} />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;

import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, PenLine, LineChart, Brain, Users, Bell, User, LogOut } from 'lucide-react';

const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/entry', label: 'Daily Entry', icon: PenLine },
    { path: '/trends', label: 'Health Trends', icon: LineChart },
    { path: '/insights', label: 'AI Insights', icon: Brain },
    { path: '/family', label: 'Family Monitoring', icon: Users },
];

export default function Layout() {
    const navigate = useNavigate();
    const location = useLocation();

    const getPageTitle = () => {
        const activeRoute = [...navItems,
        { path: '/notifications', label: 'Notifications' },
        { path: '/profile', label: 'Profile' }
        ].find(item => item.path === location.pathname);
        return activeRoute ? activeRoute.label : 'LifeLens';
    };

    return (
        <div className="app-layout">
            {/* Desktop Sidebar */}
            <nav className="sidebar">
                <div style={{ padding: '32px 24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '8px', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>LL</div>
                    <h1 style={{ fontSize: '20px', margin: 0, fontWeight: 700, letterSpacing: '-0.5px' }}>LifeLens AI</h1>
                </div>

                <div style={{ flex: 1, padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-tertiary)', textTransform: 'uppercase', marginBottom: '8px', paddingLeft: '8px' }}>Menu</div>
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                        >
                            <item.icon size={20} />
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </div>

                <div style={{ padding: '24px 16px', borderTop: '1px solid var(--border)' }}>
                    <NavLink to="/profile" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#E5E7EB', backgroundImage: 'url(https://ui-avatars.com/api/?name=Aarav+Mehta&background=4F6D7A&color=fff)', backgroundSize: 'cover' }}></div>
                        <div style={{ display: 'flex', flexDirection: 'column', marginLeft: '4px' }}>
                            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>Aarav Mehta</span>
                            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>View Profile</span>
                        </div>
                    </NavLink>
                </div>
            </nav>

            {/* Main Content Area */}
            <main className="main-content">
                <header className="app-header">
                    <h2 style={{ fontSize: '24px', fontWeight: 600 }}>{getPageTitle()}</h2>
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                        <button className="btn-icon" onClick={() => navigate('/notifications')} style={{ position: 'relative' }}>
                            <Bell size={24} />
                            <div style={{ position: 'absolute', top: 6, right: 6, width: 8, height: 8, backgroundColor: 'var(--danger)', borderRadius: '50%', border: '2px solid var(--bg-card)' }}></div>
                        </button>
                        <button className="btn-icon" onClick={() => navigate('/login')}>
                            <LogOut size={20} />
                        </button>
                    </div>
                </header>

                <div className="page-content animate-fade-in">
                    <Outlet />
                </div>
            </main>

            {/* Mobile Bottom Navigation */}
            <nav className="bottom-nav">
                {navItems.slice(0, 4).map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `bottom-nav-link ${isActive ? 'active' : ''}`}
                    >
                        <item.icon size={24} />
                        <span style={{ fontSize: '10px', marginTop: '4px', fontWeight: 500 }}>{item.label.split(' ')[0]}</span>
                    </NavLink>
                ))}
            </nav>

            <style>{`
        .sidebar-link {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          border-radius: var(--radius-sm);
          color: var(--text-secondary);
          transition: all 0.2s ease;
          font-weight: 500;
        }
        .sidebar-link:hover {
          background-color: var(--bg-app);
          color: var(--text-primary);
        }
        .sidebar-link.active {
          background-color: var(--primary-light);
          color: var(--primary);
          font-weight: 600;
        }
        
        .bottom-nav-link {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: var(--text-tertiary);
          padding: 8px;
          flex: 1;
        }
        .bottom-nav-link.active {
          color: var(--primary);
        }
      `}</style>
        </div>
    );
}

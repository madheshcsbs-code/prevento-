import { userSettings } from '../data/mockData';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';

export default function Profile() {
    const navigate = useNavigate();

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>

            {/* Profile Header */}
            <div className="card" style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                <img src={userSettings.avatar} alt="Avatar" style={{ width: 96, height: 96, borderRadius: '50%' }} />
                <div>
                    <h2 style={{ fontSize: '28px', fontWeight: 'bold' }}>{userSettings.name}</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '16px' }}>{userSettings.occupation}</p>
                    <button className="btn btn-outline" style={{ marginTop: '12px', padding: '8px 16px', fontSize: '14px' }}>Edit Profile</button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '24px' }}>

                {/* Settings Form */}
                <div className="card" style={{ gridColumn: 'span 12', '@media(min-width: 768px)': { gridColumn: 'span 7' } }}>
                    <h3 style={{ marginBottom: '20px' }}>Account Settings</h3>
                    <div className="input-group">
                        <label className="input-label">Email</label>
                        <input type="text" className="input" defaultValue="aarav@example.com" />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Password</label>
                        <button className="btn btn-outline" style={{ width: '100%' }}>Change Password</button>
                    </div>
                    <div className="input-group">
                        <label className="input-label">Connected Devices</label>
                        <button className="btn btn-outline" style={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                            <span>Apple Watch</span>
                            <span style={{ color: 'var(--success)' }}>Connected</span>
                        </button>
                    </div>
                </div>

                {/* Preferences */}
                <div className="card" style={{ gridColumn: 'span 12', '@media(min-width: 768px)': { gridColumn: 'span 5' } }}>
                    <h3 style={{ marginBottom: '20px' }}>Preferences</h3>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <div>
                            <div style={{ fontWeight: 500 }}>Push Notifications</div>
                            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>AI insights & alerts</div>
                        </div>
                        <div style={{ width: 44, height: 24, backgroundColor: 'var(--primary)', borderRadius: '12px', position: 'relative', cursor: 'pointer' }}>
                            <div style={{ position: 'absolute', right: 2, top: 2, width: 20, height: 20, backgroundColor: 'white', borderRadius: '50%' }}></div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <div>
                            <div style={{ fontWeight: 500 }}>Daily Reminders</div>
                            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>To log your metrics</div>
                        </div>
                        <div style={{ width: 44, height: 24, backgroundColor: 'var(--primary)', borderRadius: '12px', position: 'relative', cursor: 'pointer' }}>
                            <div style={{ position: 'absolute', right: 2, top: 2, width: 20, height: 20, backgroundColor: 'white', borderRadius: '50%' }}></div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                        <div>
                            <div style={{ fontWeight: 500 }}>Data Privacy</div>
                            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Share anonymous data</div>
                        </div>
                        <div style={{ width: 44, height: 24, backgroundColor: 'var(--border)', borderRadius: '12px', position: 'relative', cursor: 'pointer' }}>
                            <div style={{ position: 'absolute', left: 2, top: 2, width: 20, height: 20, backgroundColor: 'white', borderRadius: '50%' }}></div>
                        </div>
                    </div>

                    <button className="btn btn-outline" style={{ width: '100%', color: 'var(--danger)', borderColor: 'var(--danger)' }} onClick={() => navigate('/login')}>
                        <LogOut size={16} /> Log Out
                    </button>
                </div>

            </div>

        </div>
    );
}

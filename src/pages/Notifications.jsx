import { BrainCircuit, Activity, Users, Star } from 'lucide-react';

export default function Notifications() {
    const notifications = [
        { id: 1, type: 'insight', title: 'New AI Insight Available', desc: 'We noticed a correlation between your activity and sleep patterns.', time: '2 hours ago', icon: BrainCircuit, color: 'var(--primary)' },
        { id: 2, type: 'family', title: 'Sunita Mehta Update', desc: "Sunita's activity has been lower than usual for the past 3 days.", time: '5 hours ago', icon: Users, color: 'var(--warning)' },
        { id: 3, type: 'achievement', title: 'Goal Reached!', desc: 'You hit your weekly activity target. Great job maintaining consistency.', time: 'Yesterday', icon: Star, color: 'var(--success)' },
        { id: 4, type: 'reminder', title: 'Daily Log Reminder', desc: "Don't forget to log your metrics for yesterday.", time: 'Yesterday', icon: Activity, color: 'var(--text-tertiary)' },
    ];

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '24px' }}>Notifications</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {notifications.map(n => (
                    <div key={n.id} className="card" style={{ display: 'flex', gap: '16px', alignItems: 'center', padding: '20px' }}>
                        <div style={{ width: 48, height: 48, borderRadius: '50%', backgroundColor: `${n.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: n.color }}>
                            <n.icon size={24} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <h4 style={{ fontSize: '16px', fontWeight: 600 }}>{n.title}</h4>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>{n.desc}</p>
                        </div>
                        <span style={{ fontSize: '12px', color: 'var(--text-tertiary)', whiteSpace: 'nowrap' }}>{n.time}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

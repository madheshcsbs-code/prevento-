import { familyMembers } from '../data/mockData';
import { PhoneCall, MessageCircle, AlertCircle, Heart } from 'lucide-react';

export default function Family() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: '24px', fontWeight: 'bold' }}>Family Monitoring</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Keep an eye on the wellbeing of your loved ones.</p>
                </div>
                <button className="btn btn-primary">+ Add Member</button>
            </div>

            {/* Linked Members */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                {familyMembers.map(member => (
                    <div key={member.id} className="card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                                <img src={member.avatar} alt={member.name} style={{ width: 64, height: 64, borderRadius: '50%' }} />
                                <div>
                                    <h3 style={{ fontSize: '18px', fontWeight: 'bold' }}>{member.name}</h3>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{member.relation}, {member.age}</p>
                                </div>
                            </div>
                            <div style={{
                                padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '12px', fontWeight: 600,
                                backgroundColor: member.status === 'Good' ? 'var(--success-bg)' : 'var(--danger-bg)',
                                color: member.status === 'Good' ? 'var(--success)' : 'var(--danger)'
                            }}>
                                {member.status}
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-app)', padding: '16px', borderRadius: 'var(--radius-sm)', marginBottom: '20px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Heart size={18} color="var(--primary)" />
                                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Wellbeing Score</span>
                            </div>
                            <span style={{ fontWeight: 'bold', fontSize: '18px' }}>{member.score}/100</span>
                        </div>

                        {member.issue && (
                            <div style={{
                                display: 'flex', gap: '8px',
                                backgroundColor: 'var(--warning-bg)', color: 'var(--text-primary)', padding: '12px', borderRadius: 'var(--radius-sm)', fontSize: '13px', marginBottom: '20px'
                            }}>
                                <AlertCircle size={16} color="var(--warning)" style={{ flexShrink: 0 }} />
                                <span><strong style={{ color: 'var(--warning)' }}>Insight:</strong> {member.issue}</span>
                            </div>
                        )}

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button className="btn btn-outline" style={{ flex: 1, padding: '10px' }}><MessageCircle size={18} /> Message</button>
                            <button className="btn btn-primary" style={{ flex: 1, padding: '10px' }}><PhoneCall size={18} /> Call</button>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}

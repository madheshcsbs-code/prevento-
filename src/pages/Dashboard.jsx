import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { userSettings, weeklyData, aiInsights } from '../data/mockData';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';
import { Activity, Moon, BrainCircuit, ArrowRight } from 'lucide-react';

export default function Dashboard() {
    const navigate = useNavigate();
    const [greeting, setGreeting] = useState('Good Morning');

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour >= 12 && hour < 17) setGreeting('Good Afternoon');
        else if (hour >= 17) setGreeting('Good Evening');
    }, []);

    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    const recentData = weeklyData.slice(-3); // mock small trend data

    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '24px' }}>
            {/* Welcome Card */}
            <div className="card" style={{ gridColumn: 'span 12' }}>
                <h2 style={{ fontSize: '28px', marginBottom: '8px' }}>{greeting}, {userSettings.name.split(' ')[0]}</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Today is {today}. Your wellness patterns are looking steady this week.</p>
            </div>

            {/* Health Score */}
            <div className="card" style={{ gridColumn: 'span 12', '@media(min-width: 768px)': { gridColumn: 'span 4' }, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <h3 style={{ marginBottom: '24px', alignSelf: 'flex-start' }}>Overall Health Score</h3>
                <div style={{ position: 'relative', width: 140, height: 140, borderRadius: '50%', background: 'conic-gradient(var(--success) 82%, var(--bg-app) 0)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                    <div style={{ width: 120, height: 120, borderRadius: '50%', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--text-primary)' }}>{userSettings.healthScore}</span>
                        <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>/ 100</span>
                    </div>
                </div>
                <div style={{ padding: '4px 12px', borderRadius: 'var(--radius-full)', background: 'var(--success-bg)', color: 'var(--success)', fontWeight: 600, fontSize: '14px' }}>
                    {userSettings.status}
                </div>
            </div>

            {/* Metrics Row */}
            <div style={{ gridColumn: 'span 12', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
                {/* Sleep */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <h3 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><Moon size={20} color="var(--primary)" /> Sleep</h3>
                        <span style={{ fontSize: '12px', color: 'var(--success)', fontWeight: 'bold' }}>+1.5h</span>
                    </div>
                    <p style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '8px' }}>8.0 <span style={{ fontSize: '16px', color: 'var(--text-secondary)', fontWeight: 'normal' }}>hrs</span></p>
                    <div style={{ height: '40px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={recentData}>
                                <YAxis domain={['dataMin - 1', 'dataMax + 1']} hide />
                                <Line type="monotone" dataKey="sleep" stroke="var(--primary)" strokeWidth={3} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Activity */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <h3 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><Activity size={20} color="var(--success)" /> Activity</h3>
                        <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 'bold' }}>Steady</span>
                    </div>
                    <p style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '8px' }}>9,500 <span style={{ fontSize: '16px', color: 'var(--text-secondary)', fontWeight: 'normal' }}>steps</span></p>
                    <div style={{ height: '40px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={recentData}>
                                <YAxis domain={['dataMin - 1000', 'dataMax + 1000']} hide />
                                <Line type="monotone" dataKey="activity" stroke="var(--success)" strokeWidth={3} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Stress */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <h3 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><BrainCircuit size={20} color="var(--warning)" /> Stress</h3>
                        <span style={{ fontSize: '12px', color: 'var(--success)', fontWeight: 'bold' }}>-5%</span>
                    </div>
                    <p style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '8px' }}>Low</p>
                    <div style={{ height: '40px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={recentData}>
                                <YAxis domain={[0, 100]} hide />
                                <Line type="monotone" dataKey="stress" stroke="var(--warning)" strokeWidth={3} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* AI Insights Teaser */}
            <div className="card" style={{ gridColumn: 'span 12', backgroundColor: 'var(--primary)', color: 'white' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h3 style={{ color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <BrainCircuit size={20} opacity={0.8} /> LifeLens Insights
                    </h3>
                    <button className="btn" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', padding: '8px 16px' }} onClick={() => navigate('/insights')}>
                        View All <ArrowRight size={16} />
                    </button>
                </div>
                <p style={{ fontSize: '16px', lineHeight: 1.6, opacity: 0.9 }}>
                    {aiInsights[1].description}
                </p>
            </div>
        </div>
    );
}

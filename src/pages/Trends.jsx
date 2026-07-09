import { weeklyData } from '../data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function Trends() {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '24px' }}>

                {/* Sleep Trends */}
                <div className="card" style={{ gridColumn: 'span 12', '@media(min-width: 1024px)': { gridColumn: 'span 6' } }}>
                    <h3 style={{ marginBottom: '24px' }}>Sleep Patterns (Past 7 Days)</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorSleep" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
                                <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }}
                                    itemStyle={{ color: 'var(--primary)' }}
                                />
                                <Area type="monotone" dataKey="sleep" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorSleep)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Activity Trends */}
                <div className="card" style={{ gridColumn: 'span 12', '@media(min-width: 1024px)': { gridColumn: 'span 6' } }}>
                    <h3 style={{ marginBottom: '24px' }}>Activity Levels (Steps)</h3>
                    <div style={{ height: '300px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-secondary)' }} />
                                <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="3 3" />
                                <Tooltip
                                    cursor={{ fill: 'var(--bg-app)' }}
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: 'var(--shadow-md)' }}
                                />
                                <Bar dataKey="activity" fill="var(--success)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Timeline view */}
            <div className="card">
                <h3 style={{ marginBottom: '24px' }}>Notable Health Events</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                    <div style={{ display: 'flex', gap: '16px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: 'var(--success)', marginTop: 4 }}></div>
                            <div style={{ width: 2, flex: 1, backgroundColor: 'var(--border)', marginTop: 8 }}></div>
                        </div>
                        <div style={{ paddingBottom: '16px' }}>
                            <h4 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)' }}>Consistent Sleep Pattern Achieved</h4>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>You've maintained 8+ hours of sleep over the weekend, matching your target baseline.</p>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '16px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: 'var(--warning)', marginTop: 4 }}></div>
                        </div>
                        <div>
                            <h4 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-primary)' }}>Stress Spike Detected</h4>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>Thursday showed a 50% increase in self-reported stress, correlating with reduced sleep on Wednesday night.</p>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    );
}

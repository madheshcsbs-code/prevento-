import { aiInsights, userSettings } from '../data/mockData';
import { BrainCircuit, AlertTriangle, ShieldCheck, Zap } from 'lucide-react';

export default function Insights() {
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '32px' }}>

            {/* Personalized Health Summary */}
            <div className="card">
                <h2 style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    <BrainCircuit color="var(--primary)" />
                    Your AI Synthesis
                </h2>
                <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'var(--text-secondary)' }}>
                    Based on the last 14 days of data, {userSettings.name.split(' ')[0]}, your body is showing strong resilience, though your midweek stress levels are slightly elevating your resting heart rate. Your consistent weekend recovery is currently managing this well. However, to maintain your overall health score of {userSettings.healthScore}, we suggest slightly adjusting your Wednesday or Thursday evening routines to decompress earlier.
                </p>
            </div>

            {/* Risk Indicators */}
            <div>
                <h3 style={{ marginBottom: '16px', fontSize: '20px' }}>Pattern Awareness</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                    <div className="card" style={{ borderLeft: '4px solid var(--success)', padding: '20px' }}>
                        <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                            <ShieldCheck size={18} color="var(--success)" /> Activity Decline
                        </h4>
                        <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px' }}>Risk Level: <strong style={{ color: 'var(--success)' }}>Low</strong></div>
                        <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>Your step counts have remained very consistent.</p>
                    </div>
                    <div className="card" style={{ borderLeft: '4px solid var(--warning)', padding: '20px' }}>
                        <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                            <AlertTriangle size={18} color="var(--warning)" /> Sleep Fragmentation
                        </h4>
                        <div style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px' }}>Risk Level: <strong style={{ color: 'var(--warning)' }}>Elevated</strong></div>
                        <p style={{ fontSize: '13px', color: 'var(--text-tertiary)' }}>Midweek data shows restless patches between 2am - 4am.</p>
                    </div>
                </div>
            </div>

            {/* Preventive Suggestions */}
            <div>
                <h3 style={{ marginBottom: '16px', fontSize: '20px' }}>Micro-Suggestions</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {aiInsights.map(insight => (
                        <div key={insight.id} className="card" style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                            <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: insight.type === 'warning' ? 'var(--warning-bg)' : 'var(--success-bg)', color: insight.type === 'warning' ? 'var(--warning)' : 'var(--success)' }}>
                                <Zap size={24} />
                            </div>
                            <div>
                                <h4 style={{ fontSize: '18px', marginBottom: '8px' }}>{insight.title}</h4>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{insight.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div style={{ fontSize: '12px', color: 'var(--text-tertiary)', textAlign: 'center', marginTop: '16px' }}>
                Note: These insights are based on pattern recognition from your logged data, not medical diagnoses.
            </div>

        </div>
    );
}

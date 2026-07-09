import { useState } from 'react';
import { CheckCircle } from 'lucide-react';

export default function DailyEntry() {
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div className="card">
                <div style={{ marginBottom: '24px' }}>
                    <h2 style={{ fontSize: '24px', fontWeight: 'bold' }}>Log Today's Wellness</h2>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Track your core metrics to help our AI recognize long-term patterns.</p>
                </div>

                {success ? (
                    <div className="animate-fade-in" style={{ padding: '40px 20px', textAlign: 'center', backgroundColor: 'var(--success-bg)', borderRadius: 'var(--radius-md)' }}>
                        <CheckCircle size={48} color="var(--success)" style={{ margin: '0 auto 16px' }} />
                        <h3 style={{ color: 'var(--success)', marginBottom: '8px' }}>Logged Successfully</h3>
                        <p style={{ color: 'var(--text-secondary)' }}>Your daily patterns have been updated.</p>
                        <button className="btn btn-outline" style={{ marginTop: '24px' }} onClick={() => setSuccess(false)}>Log Another Day</button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="animate-fade-in">
                        <div className="input-group">
                            <label className="input-label">Sleep Duration</label>
                            <select className="input" defaultValue="7-8">
                                <option value="<5">Less than 5 hours</option>
                                <option value="5-6">5 - 6 hours</option>
                                <option value="6-7">6 - 7 hours</option>
                                <option value="7-8">7 - 8 hours</option>
                                <option value=">8">More than 8 hours</option>
                            </select>
                        </div>

                        <div className="input-group">
                            <label className="input-label">Physical Activity</label>
                            <select className="input" defaultValue="moderate">
                                <option value="none">None</option>
                                <option value="light">Light (e.g., casual walking, stretching)</option>
                                <option value="moderate">Moderate (e.g., brisk walk, yoga)</option>
                                <option value="intense">Intense (e.g., running, gym session)</option>
                            </select>
                        </div>

                        <div className="input-group">
                            <label className="input-label">Water Intake</label>
                            <select className="input" defaultValue="adequate">
                                <option value="low">Less than 4 glasses</option>
                                <option value="adequate">4 - 8 glasses</option>
                                <option value="high">More than 8 glasses</option>
                            </select>
                        </div>

                        <div className="input-group">
                            <label className="input-label">Overall Stress Level (1-10)</label>
                            <input type="range" min="1" max="10" defaultValue="4" style={{ width: '100%', margin: '12px 0' }} />
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-tertiary)' }}>
                                <span>Very Low</span>
                                <span>Very High</span>
                            </div>
                        </div>

                        <div className="input-group">
                            <label className="input-label">Mood</label>
                            <div style={{ display: 'flex', gap: '16px', marginTop: '8px' }}>
                                {['😢', '😐', '🙂', '😊', '😁'].map((emoji, idx) => (
                                    <button type="button" key={idx} style={{ fontSize: '32px', padding: '8px', borderRadius: '50%', background: 'var(--bg-app)', border: '1px solid transparent', cursor: 'pointer', flex: 1, display: 'flex', justifyContent: 'center' }}
                                        onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
                                        onMouseOut={(e) => e.currentTarget.style.borderColor = 'transparent'}>
                                        {emoji}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '16px', fontSize: '16px', marginTop: '16px' }}>
                            Save Entry
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}

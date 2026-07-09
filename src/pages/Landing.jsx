import { useNavigate } from 'react-router-dom';
import { Activity, ShieldCheck, Heart, ArrowRight } from 'lucide-react';

export default function Landing() {
    const navigate = useNavigate();

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-app)', display: 'flex', flexDirection: 'column' }}>
            <header style={{ padding: '24px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-card)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', fontSize: '20px', color: 'var(--primary)' }}>
                    <div style={{ padding: '8px', borderRadius: '8px', backgroundColor: 'var(--primary)', color: 'white' }}>LL</div>
                    LifeLens AI
                </div>
                <div style={{ display: 'flex', gap: '16px' }}>
                    <button className="btn btn-outline" onClick={() => navigate('/login')}>Login</button>
                    <button className="btn btn-primary" onClick={() => navigate('/signup')}>Start Free</button>
                </div>
            </header>

            <main style={{ flex: 1 }}>
                {/* Hero */}
                <section style={{ textAlign: 'center', padding: '100px 24px', backgroundColor: 'white' }}>
                    <h1 style={{ fontSize: '56px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '24px', letterSpacing: '-1px' }}>
                        Prevent, don't just react.
                    </h1>
                    <p style={{ fontSize: '20px', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.6 }}>
                        LifeLens is your proactive health companion. We identify long-term pattern changes in sleep, activity, and stress before small issues become serious ones.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
                        <button className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '18px' }} onClick={() => navigate('/signup')}>
                            Get Started
                        </button>
                    </div>
                </section>

                {/* Features */}
                <section style={{ padding: '80px 24px', maxWidth: '1000px', margin: '0 auto' }}>
                    <h2 style={{ textAlign: 'center', fontSize: '32px', marginBottom: '48px' }}>Why LifeLens?</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
                        <div className="card" style={{ textAlign: 'center' }}>
                            <div style={{ width: 64, height: 64, margin: '0 auto 16px', backgroundColor: 'var(--primary-light)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                                <Activity size={32} />
                            </div>
                            <h3 style={{ marginBottom: '12px' }}>Pattern Detection</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Advanced AI watches for subtle shifts in your daily wellness metrics, alerting you to early warning signs.</p>
                        </div>
                        <div className="card" style={{ textAlign: 'center' }}>
                            <div style={{ width: 64, height: 64, margin: '0 auto 16px', backgroundColor: 'var(--success-bg)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--success)' }}>
                                <Heart size={32} />
                            </div>
                            <h3 style={{ marginBottom: '12px' }}>Family Monitoring</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Stay connected with elderly parents or loved ones. Get peace of mind with gentle, non-intrusive updates.</p>
                        </div>
                        <div className="card" style={{ textAlign: 'center' }}>
                            <div style={{ width: 64, height: 64, margin: '0 auto 16px', backgroundColor: 'var(--warning-bg)', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--warning)' }}>
                                <ShieldCheck size={32} />
                            </div>
                            <h3 style={{ marginBottom: '12px' }}>Privacy First</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Your health data belongs to you. We use state-of-the-art encryption to ensure your information is strictly private.</p>
                        </div>
                    </div>
                </section>

                {/* How It Works */}
                <section style={{ padding: '80px 24px', backgroundColor: 'white' }}>
                    <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                        <h2 style={{ fontSize: '32px', marginBottom: '48px' }}>How It Works</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', textAlign: 'left' }}>
                                <div style={{ fontSize: '48px', fontWeight: 'bold', color: 'var(--primary-light)' }}>1</div>
                                <div>
                                    <h4 style={{ fontSize: '20px', marginBottom: '8px' }}>Log Your Day Simply</h4>
                                    <p style={{ color: 'var(--text-secondary)' }}>Takes 30 seconds a day to record sleep, mood, and stress.</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', textAlign: 'left' }}>
                                <div style={{ fontSize: '48px', fontWeight: 'bold', color: 'var(--primary-light)' }}>2</div>
                                <div>
                                    <h4 style={{ fontSize: '20px', marginBottom: '8px' }}>We Analyze Patterns</h4>
                                    <p style={{ color: 'var(--text-secondary)' }}>Our AI reviews your continuous data to find hidden trends over time.</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '24px', textAlign: 'left' }}>
                                <div style={{ fontSize: '48px', fontWeight: 'bold', color: 'var(--primary-light)' }}>3</div>
                                <div>
                                    <h4 style={{ fontSize: '20px', marginBottom: '8px' }}>You Take Action</h4>
                                    <p style={{ color: 'var(--text-secondary)' }}>Get actionable micro-suggestions that improve your long-term wellbeing.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA */}
                <section style={{ padding: '80px 24px', textAlign: 'center', backgroundColor: 'var(--primary)', color: 'white' }}>
                    <h2 style={{ fontSize: '36px', marginBottom: '24px', color: 'white' }}>Ready for a healthier tomorrow?</h2>
                    <button className="btn" style={{ padding: '16px 32px', fontSize: '18px', backgroundColor: 'white', color: 'var(--primary)' }} onClick={() => navigate('/signup')}>
                        Join LifeLens Today <ArrowRight size={20} />
                    </button>
                </section>
            </main>

            <footer style={{ padding: '32px 48px', textAlign: 'center', color: 'var(--text-secondary)', borderTop: '1px solid var(--border)', backgroundColor: 'var(--bg-card)' }}>
                <p>&copy; 2026 LifeLens AI. All rights reserved.</p>
            </footer>
        </div>
    );
}

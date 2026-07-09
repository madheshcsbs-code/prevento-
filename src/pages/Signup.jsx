import { useNavigate, Link } from 'react-router-dom';

export default function Signup() {
    const navigate = useNavigate();

    const handleSignup = (e) => {
        e.preventDefault();
        navigate('/dashboard');
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-app)' }}>
            <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '40px' }}>
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <h2 style={{ fontSize: '24px', fontWeight: 'bold' }}>Create Account</h2>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Start your preventive health journey</p>
                </div>

                <form onSubmit={handleSignup}>
                    <div className="input-group">
                        <label className="input-label">Full Name</label>
                        <input type="text" required className="input" placeholder="Aarav Mehta" />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Email Address</label>
                        <input type="email" required className="input" placeholder="aarav@example.com" />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Password</label>
                        <input type="password" required className="input" placeholder="••••••••" />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '24px', padding: '14px' }}>
                        Create Account
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '24px', color: 'var(--text-secondary)' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Log In</Link>
                </div>
            </div>
        </div>
    );
}

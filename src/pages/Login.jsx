import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        navigate('/dashboard'); // Mock login
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-app)' }}>
            <div className="card" style={{ width: '100%', maxWidth: '400px', padding: '40px' }}>
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <h2 style={{ fontSize: '24px', fontWeight: 'bold' }}>Welcome Back</h2>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Log in to your LifeLens account</p>
                </div>

                <form onSubmit={handleLogin}>
                    <div className="input-group">
                        <label className="input-label">Email Address</label>
                        <input type="email" required className="input" placeholder="aarav@example.com" defaultValue="aarav@example.com" />
                    </div>

                    <div className="input-group">
                        <label className="input-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                            Password
                            <span style={{ color: 'var(--primary)', cursor: 'pointer' }}>Forgot?</span>
                        </label>
                        <input type="password" required className="input" placeholder="••••••••" defaultValue="password123" />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '24px', padding: '14px' }}>
                        Sign In
                    </button>
                </form>

                <div style={{ textAlign: 'center', marginTop: '24px', color: 'var(--text-secondary)' }}>
                    Don't have an account? <Link to="/signup" style={{ color: 'var(--primary)', fontWeight: 600 }}>Sign Up</Link>
                </div>
            </div>
        </div>
    );
}

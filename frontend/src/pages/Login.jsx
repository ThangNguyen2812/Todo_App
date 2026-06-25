import { useState } from "react";
import useAuth from "../hooks/AuthHook";
import { useNavigate, Link } from "react-router-dom";
import styles from "../styles/Login.module.css";

export default function Login() {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const res = await login(userName, password);
        if (res.success) {
            navigate("/dashboard");
        } else {
            setError(res.message);
        }
    };

    return (
        <div className={styles.loginContainer}>
            <div className={styles.loginCard}>
                {/* Geometric SVG Header */}
                <div className={styles.headerSvgContainer}>
                    <svg viewBox="0 0 360 150" width="100%" height="150" preserveAspectRatio="none" style={{ display: "block" }}>
                        {/* Solid Orange Background */}
                        <rect width="360" height="150" fill="#ff5e36" />
                        {/* Peach Triangle on top right */}
                        <polygon points="230,0 360,0 360,60" fill="#fcd2c1" />
                        {/* White Diagonal Bottom Clipping */}
                        <polygon points="0,150 360,150 360,55 0,125" fill="#ffffff" />
                    </svg>
                </div>

                <div className={styles.cardContent}>
                    <h2 className={styles.title}>User Login</h2>
                    
                    {error && <div className={styles.errorMessage}>{error}</div>}
                    
                    <form onSubmit={handleSubmit} className={styles.form}>
                        {/* Username Field */}
                        <div className={styles.inputWrapper}>
                            <span className={styles.inputIcon}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fca186" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </span>
                            <input
                                type="text"
                                className={styles.input}
                                value={userName}
                                onChange={(e) => setUserName(e.target.value)}
                                placeholder="Username"
                                required
                            />
                        </div>
                        
                        {/* Password Field */}
                        <div className={styles.inputWrapper}>
                            <span className={styles.inputIcon}>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fca186" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                            </span>
                            <input
                                type="password"
                                className={styles.input}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password"
                                required
                            />
                        </div>

                        <button type="submit" className={styles.button}>
                            Login
                        </button>
                    </form>

                    <Link to="/forgot" className={styles.forgotLink}>
                        Forgot Username Password?
                    </Link>

                    <div className={styles.createAccountContainer}>
                        <Link to="/register" className={styles.createAccountLink}>
                            Create Your Account &rarr;
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
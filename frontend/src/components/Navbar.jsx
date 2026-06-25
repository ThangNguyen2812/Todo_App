import useAuth from "../hooks/AuthHook.js";
import styles from "../styles/Navbar.module.css";

export default function Navbar({ searchQuery, setSearchQuery }) {
    const { user, logout } = useAuth();

    return (
        <nav className={styles.navbar}>
            <div className={styles.brand}>MiniApp Dashboard</div>
            
            {/* Search Bar Container */}
            <div className={styles.searchWrapper}>
                <span className={styles.searchIcon}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ff5e36" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                </span>
                <input
                    type="text"
                    className={styles.searchInput}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search tasks..."
                />
            </div>

            <div className={styles.navLinks}>
                <span className={styles.userEmail}>Hello {user?.user?.userName ? user.user.userName.charAt(0).toUpperCase() + user.user.userName.slice(1) : ""}</span>
                <button onClick={logout} className={styles.logoutBtn}>
                    Logout
                </button>
            </div>
        </nav>
    );
}
import { Link } from 'react-router-dom';
import styles from './index.module.css';

export const Menu = () => {
    return (
        <header className={styles.header}>
            <nav className={`${styles.menu} desktop-menu`}>
                <ul className={`${styles.menu_ul} ${styles.menu_left}`}>
                    <li>
                        <Link to="/shop" className="accent_text">shop</Link>
                    </li>
                    <li>
                        <Link to="/about" className="accent_text about-link">about</Link>
                    </li>
                </ul>

                <Link to="/" className={styles.menu_logo}>
                    <img src="/logo.png" alt="Parfum logo" />
                </Link>

                <ul className={`${styles.menu_ul} ${styles.menu_right}`}>
                    <li>
                        <Link to="/blog" className="accent_text">blog</Link>
                    </li>
                    <li>
                        <Link to="/contact" className="accent_text contact-link">contact</Link>
                    </li>
                    <li>
                        <button className={styles.menu_cart_btn}>
                            <img src="/cart.png" alt="Cart" />
                        </button>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

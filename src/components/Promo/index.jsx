import { Link } from 'react-router-dom';
import styles from './index.module.css';

export const Promo = ({ children }) => {
    return (
        <section className={styles.main_block}>
            {children}

            <h1 className={styles.promo_text}>
                Elevate <span className={styles.italic}>everyday</span><br />
                moments to<br />
                <span className={styles.italic}>extraordinary</span>.
            </h1>

            <Link to="/shop" className={styles.button}>
                Shop our fragrances
            </Link>
        </section>
    );
};

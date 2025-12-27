import styles from './index.module.css';

export const Brands = () => {
    return (
        <section className={styles.brands}>
            <h2 className="section_title accent_text">As seen in</h2>
            <div className={styles.brandlist}></div>
        </section>
    );
};

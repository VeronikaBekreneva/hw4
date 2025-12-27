import styles from './index.module.css';

export const FooterColumn = ({ title, links }) => {
    return (
        <div className={styles.contactbanner_colrow}>
            <h4>{title}</h4>
            <div className={styles.contactbanner_column}>
                {links.map((link, i) => (
                    <a key={i} className={styles.paragraph_large} href={link.href}>
                        {link.label}
                    </a>
                ))}
            </div>
        </div>
    );
};

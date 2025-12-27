import styles from './ReviewCard.module.css';

export const ReviewCard = ({ star, text, avatar, name, city }) => {
    return (
        <div className={styles.reviewcard}>
        <div className={styles.reviewcard_content}>
            <div className={styles.reviewcard_stars}>
            {Array(5).fill(0).map((_, i) => (
            <span key={i} className={`material-icons ${styles.star}`}>star_outline</span>
            ))}
            </div>
            <p className="paragraph_large">{text}</p>
        </div>
        <div className={styles.reviewcard_footer}>
            <img src={avatar} alt={name} className={styles.reviewcard_avatar} />
            <div className={styles.reviewcard_author}>
            <div className={styles.reviewcard_name}>{name}</div>
            <div className="accent_text">{city}</div>
            </div>
        </div>
        </div>
    );
};

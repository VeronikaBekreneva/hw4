import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Card.module.css';

const Card = ({ title, subtitle, price, image, onSale, link }) => {
    return (
        <div className={styles.card}>
            <div className={onSale ? styles.badge : `${styles.badge} ${styles.no}`}>On Sale</div>
            <img src={image} alt={title} className={styles.card_image} />
            <div className={styles.card_content}>
                <h2 className={styles.card_title}>{title}</h2>
                <div className={styles.accent_text}>{subtitle}</div>
                <div className={styles.card_price}>{price}</div>
            </div>
            <Link to={link} className={`${styles.card_btn} ${styles.shop_now_btn}`}>
                SHOP NOW
            </Link>
        </div>
    );
};

export default Card;

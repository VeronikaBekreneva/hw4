import React, { useState } from 'react';
import styles from './index.module.css';

const Collapsible = ({ title, children }) => {
    const [isOpen, setIsOpen] = useState(false);

    const toggle = () => setIsOpen(!isOpen);

    return (
        <div className={`${styles.collapsible} ${isOpen ? styles.active : ''}`}>
            <div className={styles.header} onClick={toggle}>
                <span className={styles.accent_text}>{title}</span>
                <button className={styles.button}>
                    <span className={styles.icon}>{isOpen ? '-' : '+'}</span>
                </button>
            </div>
            <div className={styles.body}>
                <p>{children}</p>
            </div>
        </div>
    );
};

export default Collapsible;

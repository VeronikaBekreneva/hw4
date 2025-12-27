import React from 'react';
import styles from './index.module.css';

export const Title = ({ text, italicWord, className }) => {
    if (!italicWord) return <h2 className={`${styles.section_title} ${className || ''}`}>{text}</h2>;

    const parts = text.split(new RegExp(`(${italicWord})`, 'i'));

    return (
        <h2 className={`${styles.section_title} ${className || ''}`}>
            {parts.map((part, idx) => 
                part.toLowerCase() === italicWord.toLowerCase() 
                ? <span key={idx} className={styles.italic}>{part}</span> 
                : part
            )}
        </h2>
    );
};

export default Title;

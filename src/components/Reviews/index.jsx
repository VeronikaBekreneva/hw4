import { useRef } from 'react';
import styles from './index.module.css';
import { ReviewCard } from './ReviewCard';

export const Reviews = () => {
    const reviews = [
        {
        id: 1,
        text: "In love with these floral perfumes! The scents are balanced, not overpowering, and evoke a sense of serenity. I appreciate their commitment to sustainability too.",
        avatar: "/author1.png",
        name: "Samantha R.",
        city: "Miami, FL",
        },
        {
        id: 2,
        text: "A definite must-have for anyone seeking an enchanting and long-lasting fragrance experience. A true floral symphony in every bottle!",
        avatar: "/author2.png",
        name: "Natalie F.",
        city: "Atlanta, GA",
        },
        {
        id: 3,
        text: "Delighted to have found a perfume that uplifts my mood and receives compliments wherever I go. The scents are like a bouquet of nature's finest flowers fresh everyday.",
        avatar: "/author3.png",
        name: "Jessica C.",
        city: "Tampa, FL",
        },
        {
        id: 4,
        text: "Absolutely stunning scents! I get compliments every time I wear them. Truly a luxurious experience.",
        avatar: "/author1.png",
        name: "Emily K.",
        city: "New York, NY",
        },
        {
        id: 5,
        text: "I love how subtle yet long-lasting these perfumes are. Perfect for everyday wear!",
        avatar: "/author2.png",
        name: "Olivia M.",
        city: "Los Angeles, CA",
        },
        {
        id: 6,
        text: "Exquisite fragrances that make every moment special. I can’t get enough of them!",
        avatar: "/author3.png",
        name: "Sophia L.",
        city: "Chicago, IL",
        },
    ];

    const listRef = useRef(null);

    const scroll = (direction) => {
        const list = listRef.current;
        if (!list) return;
        const cardWidth = list.querySelector('.reviewcard')?.offsetWidth || 300;
        const scrollAmount = direction === 'next' ? cardWidth : -cardWidth;
        list.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    };

    return (
        <section className={styles.reviews}>
            <h2 className="section_title">
                Everyone is <span className="italic">enchanted</span> by us.
            </h2>
            <div className={styles.reviews_list} ref={listRef}>
                {reviews.map(r => (
                    <ReviewCard key={r.id} {...r} />
                ))}
            </div>
            <div className={styles.reviews_arrows}>
                <button className={styles.arrow} onClick={() => scroll('prev')}>chevron_left</button>
                <button className={styles.arrow} onClick={() => scroll('next')}>chevron_right</button>
            </div>
        </section>
    );
};
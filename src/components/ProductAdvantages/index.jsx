import React from 'react';
import styles from './index.module.css';
import { Title } from '../Title';

const advantages = [
    {
        id: 1,
        title: 'Artisanal Craftsmanship',
        description: "Our fragrances are meticulously crafted by skilled artisans who blend science with creativity. Every note is carefully chosen and combined, resulting in captivating scents.",
        image: '/iconoir_test-tube small.png',
        alt: 'Craftsmanship icon'
    },
    {
        id: 2,
        title: 'Scent Journey Innovation',
        description: "Our fragrances take you on a dynamic scent journey. As the day unfolds, our perfumes reveal different facets, adapting to your body chemistry and surroundings.",
        image: '/iconoir_flower medium.png',
        alt: 'Scent Journey icon'
    },
    {
        id: 3,
        title: 'Inspired by Nature',
        description: "Our fragrances are born from nature's palette, capturing the essence of blooming flowers, lush landscapes, and serene moments. We draw inspiration from the beauty around us.",
        image: '/iconoir_flower small.png',
        alt: 'Inspired by Nature icon'
    }
];

const ProductAdvantages = () => (
    <section className={styles.product_advantages}>
        <Title text="Unveiling creative mastery." italicWord="mastery" />
        <div className={styles.advantages_list}>
            {advantages.map((adv) => (
                <div key={adv.id} className={styles.advantage}>
                    <div className={styles.advantage_image}>
                        <img src={adv.image} alt={adv.alt} />
                    </div>
                    <div className={styles.accent_text}>{adv.title}</div>
                    <div className={styles.paragraph_large}>{adv.description}</div>
                </div>
            ))}
        </div>
    </section>
);

export default ProductAdvantages;

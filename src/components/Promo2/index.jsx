import React from 'react';
import styles from './index.module.css';
import { Title } from '../Title';

const Promo2 = () => (
    <section className={styles.promo2}>
        <div className={styles.promo2_content}>
            <Title text="Nature as the muse." italicWord="muse" />
            <p className={styles.promo2_description}>
                The sweet blush of blooming petals, the woody embrace of a forest, the crisp freshness of morning dew – these elements find their way into our fragrances, infusing them with life and authenticity. Our artisans capture these fleeting moments, distilling them into scents that encapsulate the beauty of the natural world.
            </p>
        </div>
        <img src="/ingredients_image.png" className={styles.promo2_image} alt="Ingredients" />
    </section>
);

export default Promo2;

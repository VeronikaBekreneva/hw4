import React from 'react';
import styles from './index.module.css';
import Card from '../Recommendations/Card';

const products = [
    { id: 1, title: 'Meadow', subtitle: 'BREEZY & JOYFUL', price: '$39.95', image: '/meadow.png', onSale: true, link: '/product/1' },
    { id: 2, title: 'Jardinea', subtitle: 'STRONGLY FLORAL', price: '$39.95', image: '/Jardinea.png', onSale: false, link: '/product/2' },
    { id: 3, title: 'Lavanda', subtitle: 'CALMING', price: '$39.95', image: '/lavanda.png', onSale: true, link: '/product/3' },
    { id: 4, title: 'Neroli', subtitle: 'DEEP & SWEET', price: '$39.95', image: '/neroli.png', onSale: false, link: '/product/4' },
    { id: 5, title: 'Spritz', subtitle: 'FRUITY & LIGHT', price: '$39.95', image: '/spritz.png', onSale: false, link: '/product/5' },
    { id: 6, title: 'Powder', subtitle: 'ULTRA CLEAN', price: '$39.95', image: '/powder.png', onSale: false, link: '/product/6' },
    { id: 7, title: 'Citrus', subtitle: 'TANGY', price: '$39.95', image: '/citrus.png', onSale: true, link: '/product/7' },
];


const Catalogue = () => (
    <section className={styles.catalogue}>
        <div className={styles.product_list}>
            {products.map(product => (
                <Card key={product.id} {...product} />
            ))}
        </div>
    </section>
);

export default Catalogue;

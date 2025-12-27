import React from 'react';
import styles from './index.module.css';
import Card from './Card';
import { Title } from '../Title';


const products = [
    { id: 1, title: "Meadow", subtitle: "BREEZY & JOYFUL", price: "$39.95", image: "/meadow.png", onSale: true, link: "/product/1" },
    { id: 2, title: "Jardinea", subtitle: "STRONGLY FLORAL", price: "$39.95", image: "/Jardinea.png", onSale: false, link: "/product/2" },
    { id: 3, title: "Lavanda", subtitle: "CALMING", price: "$39.95", image: "/lavanda.png", onSale: true, link: "/product/3" },
    { id: 4, title: "Neroli", subtitle: "DEEP & SWEET", price: "$39.95", image: "/neroli.png", onSale: false, link: "/product/4" },
];

export const Recommendations = () => (
    <section className={styles.recommendations}>
        <Title text="We know you’ll love these." italicWord="love" />
        <div className={styles.product_list}>
            {products.map(product => (
                <Card
                    key={product.id}
                    title={product.title}
                    subtitle={product.subtitle}
                    price={product.price}
                    image={product.image}
                    onSale={product.onSale}
                    link={product.link}
                />
            ))}
        </div>
    </section>
);

export default Recommendations;


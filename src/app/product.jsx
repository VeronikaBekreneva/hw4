import React from 'react';
import { useParams } from 'react-router-dom';
import './styles/reset.css';
import './styles/index.css';
import { Banner } from "../components/Banner";
import { Menu } from '../components/Menu';
import { ProductBlock } from '../components/ProductBlock';
import ProductAdvantages from '../components/ProductAdvantages';
import Promo2 from '../components/Promo2'; 
import { Recommendations } from '../components/Recommendations';
import { ContactBanner } from '../components/ContactBanner';

export const Product = () => {
    const { id } = useParams();

    return (
        <>
            <Banner />
            <Menu />
            <main>
                <ProductBlock productId={id} />
                <ProductAdvantages />
                <Promo2 />  
                <Recommendations />
            </main>
            <ContactBanner />
        </>
    );
};

export default Product;

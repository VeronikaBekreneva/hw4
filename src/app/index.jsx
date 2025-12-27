import React, { useState } from 'react';
import './styles/reset.css';
import './styles/index.css';

import { Banner } from '../components/Banner';
import { Menu } from '../components/Menu';
import { Promo } from '../components/Promo';
import { Brands } from '../components/Brands';
import { Recommendations } from '../components/Recommendations';
import Promo2 from '../components/Promo2'; 
import { Reviews } from '../components/Reviews';
import { ContactBanner } from '../components/ContactBanner';
import { Cart } from '../components/Cart';

export const App = () => {
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setCartOpen] = useState(false);

    const handleAdd = (id) => {
        setCartItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, qty: item.qty + 1 } : item
            )
        );
    };

    const handleRemove = (id) => {
        setCartItems((prev) =>
            prev
                .map((item) =>
                    item.id === id ? { ...item, qty: item.qty - 1 } : item
                )
                .filter((item) => item.qty > 0)
        );
    };

    const handleCheckout = () => {
        alert('Checkout!');
        setCartItems([]);
        setCartOpen(false);
    };

    const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

    return (
        <>
            <Banner onCartClick={() => setCartOpen(true)} />

            <main>
                <Promo>
                    <Menu />
                </Promo>

                <Brands />
                <Recommendations />
                <Promo2 />
                <Reviews />
            </main>

            <ContactBanner />

            {isCartOpen && (
                <Cart
                    items={cartItems}
                    total={total}
                    onClose={() => setCartOpen(false)}
                    onAdd={handleAdd}
                    onRemove={handleRemove}
                    onCheckout={handleCheckout}
                />
            )}
        </>
    );
};

export default App;

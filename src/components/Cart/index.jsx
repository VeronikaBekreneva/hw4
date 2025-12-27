import { useState, useEffect } from "react";
import styles from "./index.module.css";
import { products } from "../Product";
import { getCartByLS, saveCartByLS } from "./storage";

export const Cart = () => {
    const [items, setItems] = useState([]);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const cartLS = getCartByLS();
        const initialItems = Object.keys(cartLS).map((id) => ({
        ...products[id],
        qty: cartLS[id],
        }));
        setItems(initialItems);
    }, []);

    useEffect(() => {
        const cartObj = {};
        items.forEach((i) => (cartObj[i.id] = i.qty));
        saveCartByLS(cartObj);
    }, [items]);

    const total = items.reduce((acc, item) => acc + item.price * item.qty, 0);

    const onAdd = (id) =>
        setItems(items.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));

    const onRemove = (id) =>
        setItems(
        items
            .map((i) => (i.id === id ? { ...i, qty: Math.max(i.qty - 1, 0) } : i))
            .filter((i) => i.qty > 0)
        );

    return (
        <>
        <button onClick={() => setIsOpen(true)}>Open Cart</button>
        {isOpen && (
            <div className={styles.overlay} onClick={() => setIsOpen(false)}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>
                X
                </button>
                <h2>Cart</h2>
                {items.length === 0 ? (
                <div className={styles.empty}>Your cart is empty</div>
                ) : (
                <>
                    {items.map((item) => (
                    <div className={styles.item} key={item.id}>
                        <span>{item.name}</span>
                        <span>${item.price}</span>
                        <div>
                        <button onClick={() => onRemove(item.id)}>-</button>
                        {item.qty}
                        <button onClick={() => onAdd(item.id)}>+</button>
                        </div>
                    </div>
                    ))}
                    <div>Total: ${total.toFixed(2)}</div>
                </>
                )}
            </div>
            </div>
        )}
        </>
    );
};

import React from "react";
import styles from "./index.module.css";
import Collapsible from "../Collapsible";
import { products } from "../Product";

export const ProductBlock = ({ productId }) => {
    const product = products[productId] || products["1"];

    const formatNotes = (notesString) =>
        notesString.split("|").map((part, idx) => {
        const [title, rest] = part.split(":");
        return rest ? (
            <div className={styles.note_line} key={idx}>
            <strong>{title.trim()}:</strong> {rest.trim()}
            </div>
        ) : (
            <div className={styles.note_line} key={idx}>
            {part.trim()}
            </div>
        );
        });

    return (
        <section className={styles.product_block}>
        {}
        <div className={styles.product_photo}>
            <img
            src={product.imgs[0]}
            alt={`${product.name} 1`}
            className={styles.product_photo_img}
            />
            <img
            src="/meadow2.png"
            alt="Default second image"
            className={styles.product_photo_img}
            />
        </div>

        {}
        <div className={styles.product_info}>
            <div className={styles.main_info}>
            <h1 className={styles.h1}>{product.name}</h1>

            <div className={styles.product_quick_info}>
                <span className={styles.accent_text}>{product.shortDesc}</span>
                <span className={styles.paragraph_large}>
                ${product.price.toFixed(2)}
                </span>
            </div>

            <div className={`${styles.paragraph_large} ${styles.product_desc}`}>
                {product.desc}
            </div>

            {}
            <div
                className={`${styles.availability_soldout} ${
                product.availability === "in stock"
                    ? styles.inStock
                    : styles.soldOut
                }`}
            >
                <span className="material-icons circle_icon">circle</span>
                <span>
                {product.availability === "in stock" ? "In Stock" : "Sold Out"}
                </span>
            </div>

            {}
            <div className={styles.product_quantity}>
                <span className={styles.accent_text}>Qty</span>
                <div className={styles.quantity}>
                <span>{product.quantity}</span>
                </div>
            </div>

            {}
            <button
                className={styles.tocart_button}
                data-product-id={product.id}
                disabled={product.availability !== "in stock"}
            >
                {product.availability !== "in stock" ? "Sold Out" : "Add to cart"}
            </button>
            </div>

            {}
            <Collapsible title="Scent Notes">{formatNotes(product.notes)}</Collapsible>
            {}
            <Collapsible title="Ingredients">
            <p>{product.ingredients}</p>
            </Collapsible>
        </div>
        </section>
    );
};

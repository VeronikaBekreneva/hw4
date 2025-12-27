import React, { useState, useEffect } from "react";
import styles from "./index.module.css";

export const Banner = () => {
    const [isVisible, setIsVisible] = useState(true);


    useEffect(() => {
        if (sessionStorage.getItem("bannerClosed") === "true") {
        setIsVisible(false);
        }
    }, []);

    const handleClose = () => {
        setIsVisible(false);
        sessionStorage.setItem("bannerClosed", "true");
    };

    if (!isVisible) return null; 

    return (
        <section className={styles.banner} style={{ transition: "opacity .4s, transform .4s" }}>
        <p className={styles.text}>Just Restocked | Shop Our Fragrance Collection</p>
        <span
            className={`${styles.close_btn} material-icons`}
            onClick={handleClose}
        >
            close
        </span>
        </section>
    );
};

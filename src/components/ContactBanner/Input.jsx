import { useState } from "react";
import styles from "./index.module.css";

export const Input = () => {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [showMessage, setShowMessage] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email.trim()) {
        setMessage("Введите email!");
        setShowMessage(true);
        return;
        }

        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!pattern.test(email.trim())) {
        setMessage("Введите корректный email!");
        setShowMessage(true);
        return;
        }

        setMessage(`Спасибо за подписку, ${email.trim()}!`);
        setShowMessage(true);
        setEmail("");

        setTimeout(() => setShowMessage(false), 3000);
    };

    return (
        <div className={styles.contactbanner_form}>
        <form onSubmit={handleSubmit} className={styles.contactbanner_form}>
            <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.contactbanner_input}
            />
            <button
            type="submit"
            className={`${styles.button_white} ${styles.accent_text}`}
            >
            Subscribe
            </button>
        </form>

        {showMessage && (
            <div className={styles.subscribe_message}>
            <span className="material-icons subscribe_flower">local_florist</span>
            <span style={{ marginLeft: "5px" }}>{message}</span>
            </div>
        )}
        </div>
    );
};

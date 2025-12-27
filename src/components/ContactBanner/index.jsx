import { useState } from 'react';
import styles from './index.module.css';
import { FooterColumn } from './FooterColumn';

export const ContactBanner = () => {
    const columns = [
        {
            title: 'Company',
            links: [
                { label: 'Shop', href: '/shop' },
                { label: 'About', href: '#' },
                { label: 'Blog', href: '#' },
                { label: 'Contact', href: '#' },
                { label: 'T&C', href: '#' },
            ],
        },
        {
            title: 'Social',
            links: [
                { label: 'Tiktok', href: '#' },
                { label: 'Instagram', href: '#' },
                { label: 'Facebook', href: '#' },
                { label: 'Youtube', href: '#' },
            ],
        },
        {
            title: 'Template',
            links: [
                { label: 'Style Guide', href: '#' },
                { label: 'Changelog', href: '#' },
                { label: 'Licenses', href: '#' },
                { label: 'All Templates', href: '#' },
            ],
        },
    ];

    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const flowerIcon = `<span class="material-icons subscribe_flower">local_florist</span>`;

        if (!email.trim()) {
            setMessage(`${flowerIcon} Введите email!`);
            return;
        }

        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!pattern.test(email)) {
            setMessage(`${flowerIcon} Введите корректный email!`);
            return;
        }

        setMessage(`${flowerIcon} Спасибо за подписку, ${email}!`);
        setEmail('');
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <footer className={styles.contactbanner} id="contact">
            <h2 className={styles.hidden}>Stay connected</h2>
            <div className={styles.contactbanner_container}>
                <div className={styles.contactbanner_toprow}>
                    <div className={styles.contactbanner_leftpart}>
                        <div className={styles.contactbanner_flower}>
                            <img src="/flower.png" alt="Flower" />
                        </div>
                        <div className={styles.contactbanner_email}>
                            <h3>
                                We send <span className={`${styles.italic} ${styles.bold}`}>great</span> emails.
                            </h3>
                            <div className={styles['user-location-input']}>
                                <span className="material-icons location-icon">place</span>
                                <span className={styles['location-text']}>Detecting location...</span>
                            </div>
                            <form className={styles.contactbanner_form} onSubmit={handleSubmit}>
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className={styles.contactbanner_input}
                                />
                                <button className="button_white" type="submit">
                                    <p className="accent_text">Subscribe</p>
                                </button>
                            </form>
                        </div>
                    </div>
                    <div className={styles.contactbanner_rightpart}>
                        {columns.map((col, i) => (
                            <FooterColumn key={i} title={col.title} links={col.links} />
                        ))}
                    </div>
                </div>
                <div className={styles.contactbanner_bottomrow}>
                    <img src="/PARFUM.png" alt="Logo" />
                </div>
            </div>

            {}
            {message && (
                <div
                    className={`${styles.subscribe_message} show`}
                    dangerouslySetInnerHTML={{ __html: message }}
                />
            )}
        </footer>
    );
};

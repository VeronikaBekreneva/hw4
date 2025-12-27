import React from 'react';
import './styles/reset.css';
import './styles/index.css';
import { Banner } from "../components/Banner";
import { Menu } from "../components/Menu";
import Catalogue from "../components/Catalogue";
import { ContactBanner } from "../components/ContactBanner";

const Shop = () => {
    return (
        <div className="page page--shop">
            <Banner />
            <section className="section_block">
                <Menu />
                <h1 className="tab_title">
                    All <span className="italic"> fragrances</span>.
                </h1>
            </section>
            <main>
                <Catalogue />
            </main>
            <ContactBanner />
        </div>
    );
};

export default Shop;

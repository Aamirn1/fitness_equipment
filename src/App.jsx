import React, { useState, useEffect } from 'react';
import Header from "./components/Layout/Header";
import Footer from "./components/Layout/Footer";
import CartDrawer from "./components/Layout/CartDrawer";
import Hero from "./components/Home/Hero";
import CategoryCarousel from "./components/Home/CategoryCarousel";
import ProductCard from "./components/Products/ProductCard";
import ScrollReveal from "./components/Effects/ScrollReveal";
import FeatureSection from "./components/Effects/FeatureSection";
import ParallaxSection from "./components/Effects/ParallaxSection";
import { PRODUCTS, getProducts } from "./lib/shopify";

const App = () => {
    const [products, setProducts] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [cartCount, setCartCount] = useState(0);

    useEffect(() => {
        getProducts().then(setProducts);
    }, []);

    return (
        <div className="app-container">
            <Header
                cartCount={cartCount}
                onCartOpen={() => setIsCartOpen(true)}
            />

            <CartDrawer
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
            />

            <main>
                <Hero />

                <ScrollReveal>
                    <section className="section-padding container">
                        <div className="section-header">
                            <span className="kicker">Curated Gear</span>
                            <h2 className="section-title">Shop by Category</h2>
                        </div>
                        <CategoryCarousel />
                    </section>
                </ScrollReveal>

                <ParallaxSection
                    title="Engineered for Endurance"
                    subtitle="Precision-crafted equipment for those who refuse to settle."
                    image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
                />

                <section id="treadmills" className="section-padding container">
                    <div className="section-header">
                        <span className="kicker">Featured Collection</span>
                        <h2 className="section-title">Elite Treadmills</h2>
                    </div>
                    <div className="product-grid">
                        {products.filter(p => p.category === 'Treadmills').map(product => (
                            <ScrollReveal key={product.id}>
                                <ProductCard product={product} />
                            </ScrollReveal>
                        ))}
                    </div>
                </section>

                <FeatureSection />

                <section className="section-padding container">
                    <div className="section-header">
                        <span className="kicker">Boxing & Combat</span>
                        <h2 className="section-title">Professional Gear</h2>
                    </div>
                    <div className="product-grid">
                        {products.filter(p => p.category === 'Boxing' || p.category === 'Accessories').map(product => (
                            <ScrollReveal key={product.id}>
                                <ProductCard product={product} />
                            </ScrollReveal>
                        ))}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default App;

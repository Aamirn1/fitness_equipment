import React from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

const ParallaxSection = ({ title, subtitle, image }) => {
    const { scrollYProgress } = useScroll();
    const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

    return (
        <section className="parallax-wrapper">
            <motion.div
                className="parallax-bg"
                style={{ y, backgroundImage: `url(${image})` }}
            />
            <div className="parallax-overlay" />
            <div className="container parallax-content">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <h2 className="parallax-title">{title}</h2>
                    <p className="parallax-subtitle">{subtitle}</p>
                    <button className="btn btn-primary">Elite Collection</button>
                </motion.div>
            </div>

        </section>
    );
};

export default ParallaxSection;

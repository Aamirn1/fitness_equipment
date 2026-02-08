import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import PunchingSequence from './PunchingSequence';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="hero-wrapper">
      <PunchingSequence>
        <motion.div
          className="hero-text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <span className="hero-kicker">Experience the Ritual</span>
          <h1 className="hero-title">
            The Art of <span className="text-accent underline">Power</span>
          </h1>
          <p className="hero-subtitle">
            Engineered for athletes who demand more. Shop high-quality fitness equipment built for performance and durability.
          </p>
          <div className="hero-btns-left">
            <button className="btn btn-primary">
              Shop Now <ArrowRight size={20} />
            </button>
            <button className="btn btn-secondary">
              Catalog
            </button>
          </div>
        </motion.div>

        <motion.div
          className="hero-scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <p>Scroll to Begin</p>
          <ChevronDown size={20} />
        </motion.div>
      </PunchingSequence>

    </section>
  );
};

export default Hero;

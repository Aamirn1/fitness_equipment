import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../../lib/shopify';

const CategoryCarousel = () => {
    const scrollRef = useRef(null);

    const scroll = (direction) => {
        const { current } = scrollRef;
        if (current) {
            const scrollAmount = direction === 'left' ? -400 : 400;
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <div className="carousel-wrapper">
            <div className="carousel-controls">
                <button onClick={() => scroll('left')}><ChevronLeft /></button>
                <button onClick={() => scroll('right')}><ChevronRight /></button>
            </div>

            <div className="carousel-container" ref={scrollRef}>
                {CATEGORIES.map((cat) => (
                    <div key={cat.id} className="category-card">
                        <img src={cat.image} alt={cat.name} />
                        <div className="category-overlay">
                            <h3>{cat.name}</h3>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default CategoryCarousel;

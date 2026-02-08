import React from 'react';
import { ShoppingCart } from 'lucide-react';

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <div className="product-image">
                <img src={product.image} alt={product.title} />
                <button className="add-to-cart-overlay">
                    <ShoppingCart size={20} /> Add to Cart
                </button>
            </div>
            <div className="product-info">
                <span className="product-cat">{product.category}</span>
                <h3 className="product-title">{product.title}</h3>
                <p className="product-price">${product.price}</p>
            </div>
        </div>
    );
};

export default ProductCard;

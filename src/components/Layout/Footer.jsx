import React from 'react';

const Footer = () => {
    return (
        <footer className="footer-wrapper">
            <div className="container footer-content">
                <div className="footer-main">
                    <div className="footer-logo">PAK<span>FITNESS</span></div>
                    <p className="footer-tagline">Engineered for those who refuse to settle.</p>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} PAK FITNESS. ALL RIGHTS RESERVED.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

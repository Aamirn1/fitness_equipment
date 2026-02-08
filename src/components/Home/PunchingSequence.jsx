import React, { useEffect, useRef, useState, useMemo } from 'react';

const FRAME_COUNT = 25;
const FRAME_BASE_URL = '/ezgif-7d1ed4a3d18e0e2f-jpg/ezgif-frame-';
const FPS = 15;

const PunchingSequence = ({ children }) => {
    const canvasRef = useRef(null);
    const [images, setImages] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentIndex, setCurrentIndex] = useState(0);

    const imagePaths = useMemo(() => {
        return Array.from({ length: FRAME_COUNT }, (_, i) => {
            const frameNum = String(i + 1).padStart(3, '0');
            return `${FRAME_BASE_URL}${frameNum}.jpg`;
        });
    }, []);

    useEffect(() => {
        let loadedCount = 0;
        const loadedImages = [];

        // Safety timeout to ensure page renders even if some images fail
        const timeout = setTimeout(() => {
            if (isLoading) {
                console.warn("PunchingSequence: Loading timeout reached.");
                setIsLoading(false);
            }
        }, 3000);

        imagePaths.forEach((path, idx) => {
            const img = new Image();
            img.src = path;
            img.onload = () => {
                loadedCount++;
                loadedImages[idx] = img;
                if (loadedCount === FRAME_COUNT) {
                    setImages(loadedImages);
                    setIsLoading(false);
                    clearTimeout(timeout);
                }
            };
            img.onerror = () => {
                console.error(`Failed to load frame: ${path}`);
                loadedCount++; // Count as "processed" to avoid blocking
                if (loadedCount === FRAME_COUNT) {
                    setImages(loadedImages);
                    setIsLoading(false);
                    clearTimeout(timeout);
                }
            };
        });

        return () => clearTimeout(timeout);
    }, [imagePaths]);

    useEffect(() => {
        if (isLoading || images.length === 0) return;
        let interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % FRAME_COUNT);
        }, 1000 / FPS);
        return () => clearInterval(interval);
    }, [isLoading, images]);

    useEffect(() => {
        if (isLoading || images.length === 0) return;
        drawFrame(currentIndex);
    }, [currentIndex, isLoading, images]);

    const drawFrame = (index) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;
        const ctx = canvas.getContext('2d');
        const img = images[index];
        const dpr = window.devicePixelRatio || 2;
        const rect = canvas.getBoundingClientRect();
        if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
            ctx.scale(dpr, dpr);
        }
        ctx.clearRect(0, 0, rect.width, rect.height);
        const imgRatio = img.width / img.height;
        const canvasRatio = rect.width / rect.height;
        let drawWidth, drawHeight, offsetX, offsetY;
        if (imgRatio > canvasRatio) {
            drawHeight = rect.height;
            drawWidth = rect.height * imgRatio;
            offsetY = 0;
            offsetX = (rect.width - drawWidth) / 2;
        } else {
            drawWidth = rect.width;
            drawHeight = rect.width / imgRatio;
            offsetX = 0;
            offsetY = (rect.height - drawHeight) / 2;
        }
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    return (
        <div className="sequence-auto-wrapper">
            <div className="hero-split-layout">
                <div className="text-side-column">
                    {children}
                </div>
                <div className="canvas-side-column">
                    <div className="canvas-gradient-overlay top"></div>
                    <canvas ref={canvasRef} className="punching-canvas" />
                    <div className="canvas-gradient-overlay bottom"></div>
                    <div className="canvas-gradient-overlay left-side"></div>
                    {isLoading && (
                        <div className="loading-overlay">
                            <div className="spinner"></div>
                            <p>STAGING AREA</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PunchingSequence;

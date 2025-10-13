import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface HeroProps {
    title?: string;
    subtitle?: string;
    description?: string;
    ctaText?: string;
    ctaAction?: () => void;
    imageSrc?: string;
    imageAlt?: string;
    ctaIcon?: React.ReactNode;
}

export default function Hero({
    title = "The Room 19",
    subtitle = "An independent library in the heart of the hustling city of Bandung, Indonesia",
    description = "Library & Collaborative Space",
    ctaText = "Become a Member",
    ctaAction,
    imageSrc = "/interior.png",
    imageAlt = "Library photo",
    ctaIcon
}: HeroProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    
    // Array gambar yang bisa di-toggle
    const images = [
        { src: "/interior.png", alt: "Library interior with books and collaborative spaces" },
        { src: "/interior2.jpg", alt: "Modern library space" },
    ];
    const [scale, setScale] = useState(1.0);
    const [translateX, setTranslateX] = useState(0);
    const [translateY, setTranslateY] = useState(0);
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [lastTranslate, setLastTranslate] = useState({ x: 0, y: 0 });
    
    const imageRef = useRef<HTMLImageElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const minScale = 1.0;
    const maxScale = 2.2;
    const boundPadding = 24;
    const zoomStep = 0.12;

    // Handle zoom
    const handleZoom = (delta: number, focusX?: number, focusY?: number) => {
        const newScale = Math.max(minScale, Math.min(maxScale, scale + delta));
        setScale(newScale);
        
        if (focusX !== undefined && focusY !== undefined && containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const offsetX = (focusX - centerX) * (newScale - scale);
            const offsetY = (focusY - centerY) * (newScale - scale);
            
            setTranslateX(prev => prev - offsetX / newScale);
            setTranslateY(prev => prev - offsetY / newScale);
        }
    };

    // Handle wheel zoom
    const handleWheel = (e: React.WheelEvent) => {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -zoomStep : zoomStep;
        handleZoom(delta, e.clientX, e.clientY);
    };

    // Handle drag start
    const handleMouseDown = (e: React.MouseEvent) => {
        if (scale > 1) {
            setIsDragging(true);
            setDragStart({ x: e.clientX, y: e.clientY });
            setLastTranslate({ x: translateX, y: translateY });
        }
    };

    // Handle drag move
    const handleMouseMove = (e: React.MouseEvent) => {
        if (isDragging && scale > 1) {
            const deltaX = e.clientX - dragStart.x;
            const deltaY = e.clientY - dragStart.y;
            
            setTranslateX(lastTranslate.x + deltaX / scale);
            setTranslateY(lastTranslate.y + deltaY / scale);
        }
    };

    // Handle drag end
    const handleMouseUp = () => {
        setIsDragging(false);
    };

    // Handle keyboard
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (scale > 1) {
                switch (e.key) {
                    case 'ArrowLeft':
                        setTranslateX(prev => prev - 40 / scale);
                        break;
                    case 'ArrowRight':
                        setTranslateX(prev => prev + 40 / scale);
                        break;
                    case '+':
                    case '=':
                        handleZoom(zoomStep);
                        break;
                    case '-':
                        handleZoom(-zoomStep);
                        break;
                }
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [scale]);

    // Constrain translation to bounds
    const constrainedTranslateX = Math.max(
        -boundPadding,
        Math.min(boundPadding, translateX)
    );
    const constrainedTranslateY = Math.max(
        -boundPadding,
        Math.min(boundPadding, translateY)
    );

    return (
        <section className="w-full bg-[#CDA75A]">
            <div className="mx-auto max-w-[1280px] px-6 lg:px-10 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-[56px] items-center">
                {/* Text Block */}
                <div className="flex flex-col justify-center items-center text-center">
                    <h1 
                        className="text-[clamp(36px,5vw,64px)] font-bold tracking-[-0.01em] text-[#111111]"
                        style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
                    >
                        {title}
                    </h1>
                    <h2 
                        className="mt-2 text-[clamp(24px,3vw,38px)] font-medium tracking-[-0.01em] text-[#111111]"
                        style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
                    >
                        {subtitle}
                    </h2>
                    <p 
                        className="mt-5 text-[18px] lg:text-[20px] text-[#2B2B2B] font-medium"
                        style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
                    >
                        {description}
                    </p>
                    <button 
                        onClick={ctaAction}
                        className="group mt-9 inline-flex items-center gap-2 bg-gradient-to-r from-[#FF6B35] to-[#F7931E] text-white px-7 py-3.5 rounded-[10px] shadow-[0_8px_18px_rgba(0,0,0,0.12)] hover:shadow-[0_12px_25px_rgba(255,107,53,0.3)] hover:scale-105 transition-all duration-300 cursor-pointer font-semibold text-[15px] w-fit"
                        style={{ fontFamily: 'Poppins, ui-sans-serif, system-ui, sans-serif' }}
                    >
                        {ctaIcon && (
                            <span className="group-hover:rotate-12 transition-transform duration-300">
                                {ctaIcon}
                            </span>
                        )}
                        <span>{ctaText}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </button>
                </div>

                {/* Image Card */}
                <div className="relative flex items-center justify-center">
                    <div 
                        ref={containerRef}
                        className="relative w-full max-w-[780px] h-[min(62vh,640px)] rounded-[16px] shadow-[0_24px_40px_rgba(0,0,0,0.18)] overflow-hidden"
                    >
                        <img
                            ref={imageRef}
                            src={images[currentImageIndex].src}
                            alt={images[currentImageIndex].alt}
                            className="w-full h-full object-cover select-none pointer-events-none will-change-transform"
                            style={{
                                transform: `scale(${scale}) translate(${constrainedTranslateX}px, ${constrainedTranslateY}px)`,
                                cursor: isDragging ? 'grabbing' : (scale > 1 ? 'grab' : 'default'),
                                transition: isDragging ? 'none' : 'transform 0.1s ease-out'
                            }}
                            onMouseDown={handleMouseDown}
                            onMouseMove={handleMouseMove}
                            onMouseUp={handleMouseUp}
                            onMouseLeave={handleMouseUp}
                            onWheel={handleWheel}
                            draggable={false}
                        />

                        {/* Navigation Controls */}
                        <button
                            aria-label="Previous image"
                            onClick={() => setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)}
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm text-white grid place-items-center hover:bg-white/30 transition-all cursor-pointer"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            aria-label="Next image"
                            onClick={() => setCurrentImageIndex((prev) => (prev + 1) % images.length)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm text-white grid place-items-center hover:bg-white/30 transition-all cursor-pointer"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>


                        {/* Image Toggle Dots */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                            {images.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentImageIndex(index)}
                                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                        index === currentImageIndex 
                                            ? 'bg-white/80 scale-125' 
                                            : 'bg-white/40 hover:bg-white/60'
                                    }`}
                                    aria-label={`Go to image ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

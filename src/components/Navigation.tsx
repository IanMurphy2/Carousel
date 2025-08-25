import { useEffect, useMemo, useRef, useState } from "react";
import Carousel from "./Carousel";

const Navigation = () => {
    const images = [
        { id: 1, src: "https://picsum.photos/seed/picsum1/800/600", alt: "Una vista panorámica de la naturaleza" },
        { id: 2, src: "https://picsum.photos/seed/picsum2/800/600", alt: "Un paisaje urbano por la noche" },
        { id: 3, src: "https://picsum.photos/seed/picsum3/800/600", alt: "Un primer plano de flores silvestres" },
        { id: 4, src: "https://picsum.photos/seed/picsum4/800/600", alt: "Un animal salvaje en su hábitat natural" },
        { id: 5, src: "https://picsum.photos/seed/picsum5/800/600", alt: "Una persona haciendo deporte al aire libre" },
    ];

    const duplicatedImages = useMemo(() => [...images, ...images], [images]);

    const slidesPerView = 3;
    const containerRef = useRef<HTMLDivElement>(null);
    const [totalWidth, setTotalWidth] = useState(1000);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(true);

    const slideWidth = useMemo(() => totalWidth / slidesPerView, [totalWidth]);
    const offset = useMemo(() => currentIndex * slideWidth, [currentIndex, slideWidth]);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % duplicatedImages.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + duplicatedImages.length) % duplicatedImages.length);
    };

    useEffect(() => {
        if (containerRef.current) {
            const observer = new ResizeObserver((entries) => setTotalWidth(entries[0].contentRect.width));
            observer.observe(containerRef.current);
            return () => observer.disconnect();
        }
    }, []);

    useEffect(() => {
        if (currentIndex === images.length + 1) {
            setIsTransitioning(false); // desactivar transición
            setCurrentIndex(0); // reiniciar índice

            requestAnimationFrame(() => setIsTransitioning(true)); // reactivar transición
        }
    }, [currentIndex, images.length]);

    useEffect(() => {
        const interval = setInterval(nextSlide, 3000);
        return () => clearInterval(interval);
    }, [nextSlide]);

    return (
        <Carousel
            ref={containerRef}
            images={duplicatedImages}
            offset={offset}
            slideWidth={slideWidth}
            nextSlide={nextSlide}
            prevSlide={prevSlide}
            isTransitioning={isTransitioning}
        />
    );
};

export default Navigation;

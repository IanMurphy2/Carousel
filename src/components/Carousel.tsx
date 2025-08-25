import { forwardRef } from "react";
import Slide from "./Slide";

interface CarouselProps {
    images: { id: number; src: string; alt: string }[];
    offset: number;
    slideWidth: number;
    nextSlide: () => void;
    prevSlide: () => void;
    isTransitioning: boolean;
}

const Carousel = forwardRef<HTMLDivElement, CarouselProps>(({ images, offset, slideWidth, nextSlide, prevSlide, isTransitioning }, ref) => {
    return (
        <div className="relative w-full overflow-hidden">
            <div ref={ref} className={`flex ${isTransitioning ? "transition-transform duration-500 ease-in-out" : ""}`} style={{ transform: `translateX(-${offset}px)` }}>
                {images.map((img, index) => (
                    <Slide key={`${img.id}-${index}`} img={img} slideWidth={slideWidth} />
                ))}
            </div>

            <button onClick={prevSlide} className="absolute left-5 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded shadow">
                Prev
            </button>
            <button onClick={nextSlide} className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded shadow">
                Next
            </button>
        </div>
    );
});

export default Carousel;

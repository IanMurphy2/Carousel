interface SlideProps {
    img: { id: number; src: string; alt: string };
    slideWidth: number;
}

const Slide = ({ img, slideWidth }: SlideProps) => {
    return (
        <div style={{ minWidth: `${slideWidth}px` }}>
            <img src={img.src} alt={img.alt} className="w-full h-auto px-2 my-5" />
        </div>
    );
};

export default Slide;

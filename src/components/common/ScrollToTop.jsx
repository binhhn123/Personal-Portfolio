import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

function ScrollToTop() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShow(window.scrollY > 300);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    if (!show) return null;

    return (
        <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="
                fixed
                bottom-6
                right-6
                z-50

                flex
                items-center
                justify-center

                w-12
                h-12

                rounded-full

                bg-blue-500
                hover:bg-blue-600

                text-white

                shadow-lg

                transition-all
                duration-300
                hover:-translate-y-1
            "
        >
            <FaArrowUp size={18} />
        </button>
    );
}

export default ScrollToTop;
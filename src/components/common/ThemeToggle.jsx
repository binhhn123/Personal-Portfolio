import { FaMoon, FaSun } from "react-icons/fa";
import useTheme from "../../hooks/useTheme";

function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="
                flex
                items-center
                justify-center

                w-10
                h-10

                rounded-full

                border
                border-slate-300
                dark:border-slate-600

                bg-white
                dark:bg-slate-800

                text-slate-700
                dark:text-yellow-400

                hover:bg-slate-100
                dark:hover:bg-slate-700

                transition-all
                duration-300
            "
        >
            {theme === "dark" ? (
                <FaSun size={18} />
            ) : (
                <FaMoon size={18} />
            )}
        </button>
    );
}

export default ThemeToggle;
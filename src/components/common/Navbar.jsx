import ThemeToggle from "../common/ThemeToggle";

function Navbar() {
    const navItems = [
        "Home",
        "About",
        "Skills",
        "Projects",
        "Contact",
    ];

    return (
        <header
            className="
        fixed
        top-0
        left-0
        w-full
        z-50

        bg-white/90
        dark:bg-slate-900/90

        backdrop-blur-md

        border-b
        border-slate-300
        dark:border-slate-700

        transition-colors
        duration-300
      "
        >
            <div className="max-w-6xl mx-auto h-20 px-6 flex items-center justify-between">

                <h1 className="text-2xl font-bold text-blue-500">
                    Portfolio
                </h1>

                {/* Desktop Menu */}
                <nav className="hidden md:block">
                    <ul className="flex items-center gap-8">
                        {navItems.map((item) => (
                            <li key={item}>
                                <a
                                    href={`#${item.toLowerCase()}`}
                                    className="
                    text-slate-700
                    dark:text-slate-300

                    hover:text-blue-500
                    dark:hover:text-blue-400

                    transition-colors
                    duration-300
                  "
                                >
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Right Side */}
                <div className="flex items-center gap-4">

                    <ThemeToggle />

                    {/* Mobile Menu */}
                    <button
                        className="
              md:hidden
              text-2xl

              text-slate-700
              dark:text-white
            "
                    >
                        ☰
                    </button>

                </div>

            </div>
        </header>
    );
}

export default Navbar;
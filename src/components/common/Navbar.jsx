function Navbar() {
    const navItems = [
        "Home",
        "About",
        "Skills",
        "Projects",
        "Contact",
    ];

    return (
        <header className="fixed top-0 left-0 w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-700 z-50">
            <div className="max-w-6xl mx-auto h-20 flex items-center justify-between px-6">

                <h1 className="text-2xl font-bold text-blue-400">
                    Portfolio
                </h1>

                <nav>
                    <ul className="flex gap-8">
                        {navItems.map((item) => (
                            <li key={item}>
                                <a
                                    href={`#${item.toLowerCase()}`}
                                    className="text-gray-300 hover:text-blue-400 transition duration-300"
                                >
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

            </div>
        </header>
    );
}

export default Navbar;
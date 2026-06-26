function Footer() {
    return (
        <footer
            className="
        border-t
        border-slate-300
        dark:border-slate-700

        py-8
        mt-20

        text-center

        text-slate-600
        dark:text-slate-400

        transition-colors
        duration-300
      "
        >
            <p>
                © {new Date().getFullYear()} Binh Huynh. All rights reserved.
            </p>

            <p className="mt-2 text-sm">
                Built with React, Vite & Tailwind CSS
            </p>
        </footer>
    );
}

export default Footer;
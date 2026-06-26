function SectionTitle({ title, subtitle }) {
    return (
        <div className="mb-16 text-center">
            <h2
                className="
                    text-3xl
                    md:text-4xl
                    font-bold

                    text-blue-500
                    dark:text-blue-600

                    transition-colors
                    duration-300
                "
            >
                {title}
            </h2>

            {subtitle && (
                <p
                    className="
                        mt-4
                        max-w-2xl
                        mx-auto

                        text-slate-600
                        dark:text-slate-400

                        transition-colors
                        duration-300
                    "
                >
                    {subtitle}
                </p>
            )}
        </div>
    );
}

export default SectionTitle;
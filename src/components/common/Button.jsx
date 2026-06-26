function Button({
    children,
    href,
    variant = "primary",
    target = "_self",
    className = "",
}) {
    const styles = {
        primary:
            "bg-blue-500 text-white hover:bg-blue-600",

        outline:
            `
      border
      border-blue-500

      text-blue-500
      dark:text-blue-400

      hover:bg-blue-500
      hover:text-white
      `,
    };

    return (
        <a
            href={href}
            target={target}
            rel={target === "_blank" ? "noopener noreferrer" : undefined}
            className={`
        inline-flex
        items-center
        justify-center

        rounded-xl

        px-6
        py-3

        font-medium

        transition-colors
        duration-300

        ${styles[variant]}
        ${className}
      `}
        >
            {children}
        </a>
    );
}

export default Button;
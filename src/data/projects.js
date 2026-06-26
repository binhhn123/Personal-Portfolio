import ecommerceImage from "../assets/images/projects/ecommerce.png";
import lmsImage from "../assets/images/projects/lms.png";
import portfolioImage from "../assets/images/projects/portfolio.png";

const projects = [
    {
        id: 1,

        title: "Mini LMS Dashboard",

        description:
            "Hệ thống quản lý khóa học với CRUD, tìm kiếm, lọc dữ liệu và giao diện responsive.",

        image: lmsImage,

        tech: [
            "React",
            "Redux Toolkit",
            "Tailwind CSS",
            "Vite",
        ],

        github:
            "https://github.com/yourgithub/mini-lms",

        demo:
            "https://mini-lms.vercel.app",

        featured: true,
    },

    {
        id: 2,

        title: "Developer Portfolio",

        description:
            "Portfolio cá nhân giới thiệu bản thân, kỹ năng và các dự án nổi bật.",

        image: portfolioImage,

        tech: [
            "React",
            "Tailwind CSS",
            "Framer Motion",
        ],

        github:
            "https://github.com/yourgithub/portfolio",

        demo:
            "https://portfolio.vercel.app",

        featured: true,
    },

    {
        id: 3,

        title: "E-Commerce UI",

        description:
            "Website bán hàng với giao diện hiện đại, responsive và quản lý state bằng Redux Toolkit.",

        image: ecommerceImage,

        tech: [
            "React",
            "Redux Toolkit",
            "Tailwind CSS",
        ],

        github:
            "https://github.com/yourgithub/ecommerce",

        demo:
            "https://ecommerce.vercel.app",

        featured: false,
    },
];

export default projects;
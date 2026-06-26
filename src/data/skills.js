import {
    FaBootstrap,
    FaCss3Alt,
    FaFigma,
    FaGitAlt,
    FaGithub,
    FaHtml5,
    FaJs,
    FaReact,
} from "react-icons/fa";

import {
    SiRedux,
    SiTailwindcss,
    SiVite,
} from "react-icons/si";

const skills = [
    {
        id: 1,
        name: "HTML5",
        icon: FaHtml5,
        category: "Frontend",
    },
    {
        id: 2,
        name: "CSS3",
        icon: FaCss3Alt,
        category: "Frontend",
    },
    {
        id: 3,
        name: "JavaScript",
        icon: FaJs,
        category: "Frontend",
    },
    {
        id: 4,
        name: "React",
        icon: FaReact,
        category: "Frontend",
    },
    {
        id: 5,
        name: "Redux Toolkit",
        icon: SiRedux,
        category: "Frontend",
    },
    {
        id: 6,
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        category: "Frontend",
    },
    {
        id: 7,
        name: "Bootstrap",
        icon: FaBootstrap,
        category: "Frontend",
    },
    {
        id: 8,
        name: "Git",
        icon: FaGitAlt,
        category: "Tool",
    },
    {
        id: 9,
        name: "GitHub",
        icon: FaGithub,
        category: "Tool",
    },
    {
        id: 10,
        name: "Vite",
        icon: SiVite,
        category: "Tool",
    },
    {
        id: 11,
        name: "Figma",
        icon: FaFigma,
        category: "Design",
    },
];

export default skills;
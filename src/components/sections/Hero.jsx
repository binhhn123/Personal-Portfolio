import { motion } from "framer-motion";
import {
    FaEnvelope,
    FaGithub,
    FaLinkedin,
} from "react-icons/fa";

import profile from "../../data/profile";

import Button from "../common/Button";
import Container from "../common/Container";

function Hero() {
    return (
        <section
            id="home"
            className="
                min-h-[calc(100vh-80px)]
                flex
                items-center
                py-12
            "
        >
            <Container
                className="
                    grid
                    lg:grid-cols-2
                    gap-16
                    items-center
                "
            >
                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <p className="mb-4 text-xl font-medium text-blue-500">
                        Hi 👋 I'm
                    </p>

                    <h1
                        className="
                            text-5xl
                            lg:text-6xl
                            font-bold

                            text-slate-900
                            dark:text-white

                            transition-colors
                            duration-300
                        "
                    >
                        {profile.name}
                    </h1>

                    <h2
                        className="
                            mt-5
                            text-2xl
                            lg:text-3xl

                            text-slate-600
                            dark:text-slate-300

                            transition-colors
                            duration-300
                        "
                    >
                        {profile.role}
                    </h2>

                    <p
                        className="
                            mt-8
                            leading-8

                            text-slate-600
                            dark:text-slate-400

                            transition-colors
                            duration-300
                        "
                    >
                        {profile.summary}
                    </p>

                    <div className="mt-10 flex flex-wrap gap-5">
                        <Button
                            href={profile.cv}
                            target="_blank"
                        >
                            Download CV
                        </Button>

                        <Button
                            href="#projects"
                            variant="outline"
                        >
                            View Projects
                        </Button>
                    </div>

                    <div className="mt-10 flex gap-6 text-3xl">

                        <a
                            href={profile.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="
                                text-slate-700
                                dark:text-slate-300

                                hover:text-blue-500

                                transition-colors
                                duration-300
                            "
                        >
                            <FaGithub />
                        </a>

                        <a
                            href={profile.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="
                                text-slate-700
                                dark:text-slate-300

                                hover:text-blue-500

                                transition-colors
                                duration-300
                            "
                        >
                            <FaLinkedin />
                        </a>

                        <a
                            href={`mailto:${profile.email}`}
                            aria-label="Email"
                            className="
                                text-slate-700
                                dark:text-slate-300

                                hover:text-blue-500

                                transition-colors
                                duration-300
                            "
                        >
                            <FaEnvelope />
                        </a>

                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex justify-center"
                >
                    <img
                        src={profile.avatar}
                        alt={profile.name}
                        className="
                            h-72
                            w-72
                            lg:h-96
                            lg:w-96

                            rounded-full
                            object-cover

                            border-4
                            border-blue-500

                            shadow-2xl
                        "
                    />
                </motion.div>

            </Container>
        </section>
    );
}

export default Hero;
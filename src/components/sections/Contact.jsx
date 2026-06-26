import { FaEnvelope, FaGithub, FaLinkedin, } from "react-icons/fa";

import profile from "../../data/profile";

import Button from "../common/Button";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

function Contact() {
    return (
        <section
            id="contact"
            className="py-28"
        >
            <Container>

                <SectionTitle
                    title="Contact"
                    subtitle="Let's build something together."
                />

                <div className="flex flex-col items-center gap-8">

                    <div className="flex items-center gap-8 text-4xl">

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

                    <Button
                        href={profile.cv}
                        target="_blank"
                    >
                        Download CV
                    </Button>

                </div>

            </Container>
        </section>
    );
}

export default Contact;
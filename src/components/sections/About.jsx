import profile from "../../data/profile";
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

function About() {
    return (
        <section
            id="about"
            className="py-28"
        >
            <Container>

                <SectionTitle
                    title="About Me"
                    subtitle="A few things about me."
                />

                <div className="space-y-6">

                    {profile.about.map((paragraph, index) => (
                        <p
                            key={index}
                            className="
                                text-lg
                                leading-8

                                text-slate-600
                                dark:text-slate-400

                                transition-colors
                                duration-300
                            "
                        >
                            {paragraph}
                        </p>
                    ))}

                </div>

            </Container>
        </section>
    );
}

export default About;
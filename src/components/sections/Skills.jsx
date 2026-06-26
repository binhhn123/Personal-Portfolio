import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

import skills from "../../data/skills";

function Skills() {
    return (
        <section
            id="skills"
            className="py-28"
        >
            <Container>

                <SectionTitle
                    title="Skills"
                    subtitle="Technologies and tools I use."
                />

                <div
                    className="
                        grid
                        grid-cols-2
                        gap-6

                        md:grid-cols-3
                        lg:grid-cols-4
                    "
                >
                    {skills.map((skill) => {
                        const Icon = skill.icon;

                        return (
                            <div
                                key={skill.id}
                                className="
                                    flex
                                    flex-col
                                    items-center
                                    gap-4

                                    rounded-xl

                                    border
                                    border-slate-300
                                    dark:border-slate-700

                                    bg-white
                                    dark:bg-slate-900

                                    p-6

                                    shadow-md
                                    hover:shadow-xl

                                    transition-all
                                    duration-300

                                    hover:-translate-y-2
                                "
                            >
                                <Icon
                                    className="
                                        text-5xl
                                        text-blue-500
                                    "
                                />

                                <h3
                                    className="
                                        text-lg
                                        font-semibold

                                        text-slate-900
                                        dark:text-white

                                        transition-colors
                                        duration-300
                                    "
                                >
                                    {skill.name}
                                </h3>

                                <span
                                    className="
                                        text-sm

                                        text-slate-500
                                        dark:text-slate-400

                                        transition-colors
                                        duration-300
                                    "
                                >
                                    {skill.category}
                                </span>
                            </div>
                        );
                    })}
                </div>

            </Container>
        </section>
    );
}

export default Skills;
import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";

import ProjectCard from "../project/ProjectCard";

import projects from "../../data/projects";

function Projects() {
    const featuredProjects = projects.filter(
        (project) => project.featured
    );

    return (
        <section
            id="projects"
            className="py-28"
        >
            <Container>

                <SectionTitle
                    title="Projects"
                    subtitle="Some of my featured projects."
                />

                <div
                    className="
                        grid
                        gap-10
                        lg:grid-cols-2
                    "
                >
                    {featuredProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                        />
                    ))}
                </div>

            </Container>
        </section>
    );
}

export default Projects;
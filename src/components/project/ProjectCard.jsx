import Button from "../common/Button";

function ProjectCard({ project }) {
    return (
        <div
            className="
                overflow-hidden
                rounded-2xl

                border
                border-slate-300
                dark:border-slate-700

                bg-white
                dark:bg-slate-900

                shadow-md
                hover:shadow-xl

                transition-all
                duration-300
                hover:-translate-y-2
            "
        >
            <img
                src={project.image}
                alt={project.title}
                className="
                    w-full
                    h-56
                    object-cover
                "
            />

            <div className="p-6">

                <h3
                    className="
                        text-2xl
                        font-semibold

                        text-slate-900
                        dark:text-white

                        transition-colors
                        duration-300
                    "
                >
                    {project.title}
                </h3>

                <p
                    className="
                        mt-4
                        leading-7

                        text-slate-600
                        dark:text-slate-400

                        transition-colors
                        duration-300
                    "
                >
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-3 mt-6">
                    {project.tech.map((item) => (
                        <span
                            key={item}
                            className="
                                rounded-full

                                bg-blue-100
                                dark:bg-blue-500/20

                                px-3
                                py-1

                                text-sm
                                font-medium

                                text-blue-700
                                dark:text-blue-300

                                transition-colors
                                duration-300
                            "
                        >
                            {item}
                        </span>
                    ))}
                </div>

                <div className="flex flex-wrap gap-4 mt-8">

                    <Button
                        href={project.github}
                        target="_blank"
                    >
                        GitHub
                    </Button>

                    <Button
                        href={project.demo}
                        target="_blank"
                        variant="outline"
                    >
                        Live Demo
                    </Button>

                </div>

            </div>
        </div>
    );
}

export default ProjectCard;
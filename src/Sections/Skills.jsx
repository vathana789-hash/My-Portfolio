const skills = [
    {
        name: "HTML",
        level: 75,
    },

    {
        name: "CSS",
        level: 70,
    },

    {
        name: "JavaScript",
        level: 40,
    },

    {
        name: "React",
        level: 45,
    },

    {
        name: "Tailwind CSS",
        level: 65,
    },
];

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-background">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center mb-12">
                    <p className="text-primary font-medium mb-3">
                        WAHT I KNOW
                    </p>

                    <h2 className=" text-3xl md:text-4xl">
                        My Technical Skills
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {skills.map((skill) => (
                        <div key={skill.name} className="space-y-3">
                            <div className="flex justify-between items-center">
                                <h3 className="text-foreground font-medium">
                                    {skill.name}
                                </h3>

                                <span className="text-primary text-sm">
                                    {skill.level}%
                                </span>
                            </div>

                            <div className="w-full h-3 bg-secondary rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-primary rounded-full transition-all duration-1000" 
                                    style={{width: `${skill.level}%` }}
                                />
                            </div>
                        </div>  
                    ))}
                </div> 
            </div>
        </section>
    )
};

export default Skills;
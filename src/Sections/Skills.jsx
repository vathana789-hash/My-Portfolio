
const skills = [
  { name: "HTML", level: 75 },
  { name: "CSS", level: 70 },
  { name: "JavaScript", level: 40 },
  { name: "React", level: 45 },
  { name: "Tailwind CSS", level: 65 },
  { name: "Java", level: 25 },
  { name: "Git & GitHub", level: 50 },
  { name: "Responsive Design", level: 65 },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative py-16 md:py-20 lg:py-24 bg-background"
    >
      <div className="container mx-auto max-w-6xl px-6">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="text-primary font-semibold text-sm tracking-widest uppercase">
            What I Know
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-3">
            My Technical Skills
          </h2>

          <p className="text-muted-foreground mt-4 text-sm sm:text-base leading-relaxed">
            Technologies and tools I use to build modern,
            responsive, and user-friendly web applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 lg:gap-x-16 gap-y-8 md:gap-y-10">

          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group space-y-3"
            >
              {/* Skill Name and Percentage */}
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-foreground font-semibold text-sm sm:text-base">
                  {skill.name}
                </h3>

                <span className="text-primary font-semibold text-sm tabular-nums">
                  {skill.level}%
                </span>
              </div>

              {/* Progress Bar */}
              <div
                className="w-full h-2.5 bg-secondary rounded-full overflow-hidden"
                role="progressbar"
                aria-label={skill.name}
                aria-valuenow={skill.level}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full bg-primary rounded-full transition-all duration-700 ease-out group-hover:brightness-125"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}

        </div>

        {/* Bottom Description */}
        <div className="text-center mt-12 md:mt-16">
          <p className="text-muted-foreground text-sm">
            Always learning. Always improving.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Skills;

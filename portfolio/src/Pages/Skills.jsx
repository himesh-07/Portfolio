export default function Skills() {
  const skills = [
    {
      name: "HTML",
      percentage: 100,
    },
    {
      name: "CSS",
      percentage: 100,
    },
    {
      name: "JavaScript",
      percentage: 85,
    },
    {
      name: "React",
      percentage: 80,
    },
    {
      name: "Vite",
      percentage: 75,
    },
    {
      name: "GitHub",
      percentage: 80,
    },
    {
      name: "Node.js",
      percentage: 50,
    },
    {
      name: "Figma",
      percentage: 80,
    },
    {
      name: "MongoDB",
      percentage: 60,
    },
  ];

  return (
    <section
      id="skills"
      className="bg-gradient-to-b from-black via-blue-950 to-black text-white pt-26 pb-36 px-6"
    >
      <div className="max-w-5xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-mono">
            My <span className="text-blue-500">Skills</span>
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 shadow-[0_0_25px_rgba(255,255,255,0.08)] hover:shadow-[0_0_35px_rgba(59,130,246,0.4)] transition duration-500"
            >
              {/* Skill Name + Percentage */}
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold">
                  {skill.name}
                </h3>

                <span className="text-blue-400 font-bold">
                  {skill.percentage}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-3 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all duration-1000"
                  style={{ width: `${skill.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

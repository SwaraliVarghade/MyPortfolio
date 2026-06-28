const skills = [
  // Programming Languages
  "Java",
  "JavaScript",
  "C",
  "C++",
  "Python",

  // Frontend
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Bootstrap",
  "React.js",
  "Redux toolkit",

  // Backend
  "Core Java",
  "JSP",
  "Servlets",
  "REST APIs",

  // Databases
  "MySQL",
  "MongoDB",

  // Tools & Technologies
  "Git",
  "GitHub",
  "VS Code",
  "Eclipse IDE",

  // Computer Science Fundamentals
  "DBMS",
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Computer Networks",

  // Soft Skills
  "Problem Solving",
  "Team Collaboration",
  "Communication",
  "Analytical Thinking",
  "Adaptability",
];

function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6"
    >
      <h2 className="text-center text-4xl md:text-5xl font-bold mb-16">
        Skills
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5">

        {skills.map((skill) => (
          <div
            key={skill}
            className="
              glass
              p-4 md:p-5
              rounded-xl
              text-center
              text-sm md:text-base
              font-medium
              hover:scale-105
              hover:border-cyan-400
              transition-all
              duration-300
              cursor-default
            "
          >
            {skill}
          </div>
        ))}

      </div>
    </section>
  );
}


export default Skills;
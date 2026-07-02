function Experience() {
  const experiences = [
    {
      role: "Software Trainee",
      company: "Aavid Software",
      duration: "May 2026 - Jun 2026",
      description: [
        "Developed and maintained responsive web applications using React.js, JavaScript, HTML, CSS, and Tailwind CSS.",
        "Implemented state management using Redux Toolkit to handle application data efficiently and improve user experience.",
        "Integrated RESTful APIs and managed asynchronous data fetching for dynamic and interactive user interfaces.",
        "Built reusable React components, optimized application performance, and ensured responsiveness across different devices.",
        "Collaborated with team members to debug issues, implement new features, and enhance existing functionalities.",
        "Participated in code reviews and gained practical exposure to modern frontend development practices and project workflows."
        ]
    }
  ];

  return (
    <section
      id="experience"
      className="max-w-6xl mx-auto py-24 px-6"
    >
      <h2 className="text-center text-5xl font-bold mb-16">
        Experience
      </h2>

      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="glass rounded-2xl p-8 hover:scale-[1.02] transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-center">
              <div>
                <h3 className="text-2xl font-bold text-cyan-400">
                  {exp.role}
                </h3>

                <p className="text-lg text-white mt-1">
                  {exp.company}
                </p>
              </div>

              <p className="text-slate-400 mt-2 md:mt-0">
                {exp.duration}
              </p>
            </div>

            <ul className="mt-6 space-y-3 text-slate-300">
              {exp.description.map((point, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="text-cyan-400">▹</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
function Education() {
  const educationData = [
    {
      degree: "Master of Computer Science (MCS)",
      college: "Modern College, Pune",
      year: "2025 - 2027 (Pursuing)",
      score: "84.09% - F.Y.MSc(CS)",
    },
    {
      degree: "Bachelor of Computer Science (BCS)",
      college: "Kaveri College, Pune",
      year: "2022 - 2025",
      score: "CGPA: 9.05/10",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      college: "Mahilashram High School",
      year: "2022",
      score: "74.67%",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      college: "Mahilashram High School",
      year: "2020",
      score: "92.40%",
    },
  ];

  return (
    <section
      id="education"
      className="max-w-5xl mx-auto py-20 px-6"
    >
      <h2 className="text-center text-5xl font-bold mb-14">
        Education
      </h2>

      <div className="space-y-5">
        {educationData.map((edu, index) => (
          <div
            key={index}
            className="glass rounded-xl p-5 flex flex-col md:flex-row md:items-center md:justify-between hover:scale-[1.02] transition-all duration-300"
          >
            <div>
              <h3 className="text-xl font-semibold text-cyan-400">
                {edu.degree}
              </h3>

              <p className="text-slate-300">
                {edu.college}
              </p>
            </div>

            <div className="mt-3 md:mt-0 text-left md:text-right">
              <p className="text-slate-400">
                {edu.year}
              </p>

              <p className="text-green-400 font-medium">
                {edu.score}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
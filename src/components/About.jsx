function About() {
  return (
    <section
      id="about"
      className="max-w-6xl mx-auto py-24 px-6"
    >
      <h2 className="text-center text-5xl font-bold mb-16">
        About Me
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {/* About Card */}
        <div className="glass rounded-3xl p-8">
          <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
            Who Am I?
          </h3>

          <p className="leading-8 text-slate-300">
            I am <span className="text-white font-semibold">Swarali Varghade</span>,
            a passionate Full Stack Developer currently pursuing my
            Master of Computer Science (MCS). I enjoy building scalable
            web applications using Java, React, JSP, Servlets, and MySQL.
            My interest lies in creating innovative digital solutions that
            solve real-world problems while maintaining clean architecture
            and user-friendly experiences.
          </p>

          <p className="leading-8 text-slate-300 mt-4">
            Recently completed my internship as a Software Trainee, I have experience
            developing React applications, integrating REST APIs,
            implementing state management using Redux Toolkit, and
            building full-stack projects from concept to deployment.
          </p>
        </div>

        {/* Personal Details */}
        <div className="glass rounded-3xl p-8">
          <h3 className="text-2xl font-semibold text-cyan-400 mb-4">
            Personal Information
          </h3>

          <div className="space-y-4 text-slate-300">
            <p><strong>Name:</strong> Swarali Rahul Varghade</p>
            <p><strong>Location:</strong> Pune, Maharashtra</p>
            <p><strong>Mobile No:</strong> +91 7666142301</p>
            <p><strong>Email:</strong> swaralivarghade05@gmail.com</p>
            <p><strong>Current Status:</strong> Pursuing MCS</p>
            <p><strong>Interests:</strong> Software Development, Web Technologies, Problem Solving, Learning New Technologies</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
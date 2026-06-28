import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
  FaBriefcase,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-center text-4xl md:text-5xl font-bold mb-4">
          Let's Connect
        </h2>

        <p className="text-center text-slate-400 max-w-2xl mx-auto mb-16">
          Interested in discussing opportunities, collaborating on projects,
          or simply connecting? I'd love to hear from you.
        </p>

        <div className="glass rounded-3xl p-6 md:p-10">

          {/* Availability Banner */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 p-5 rounded-2xl bg-cyan-500/10 border border-cyan-500/20">

            <div>
              <h3 className="text-xl font-semibold">
                Open to Opportunities
              </h3>

              <p className="text-slate-400 mt-1">
                Seeking internships and entry-level software development roles.
              </p>
            </div>

            <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm">
              Available
            </span>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Email */}
            <a
              href="mailto:swaralivarghade05@gmail.com"
              className="glass rounded-2xl p-6 hover:border-cyan-400 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <FaEnvelope className="text-cyan-400 text-2xl" />

                <div>
                  <h3 className="font-semibold">
                    Email
                  </h3>

                  <p className="text-slate-300 break-all">
                    swaralivarghade05@gmail.com
                  </p>
                </div>
              </div>
            </a>

            {/* Phone */}
            <a
              href="tel:+917666142301"
              className="glass rounded-2xl p-6 hover:border-cyan-400 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <FaPhone className="text-cyan-400 text-2xl" />

                <div>
                  <h3 className="font-semibold">
                    Phone
                  </h3>

                  <p className="text-slate-300">
                    +91 7666142301
                  </p>
                </div>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/swarali-varghade/"
              target="_blank"
              rel="noreferrer"
              className="glass rounded-2xl p-6 hover:border-cyan-400 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <FaLinkedin className="text-cyan-400 text-2xl" />

                <div>
                  <h3 className="font-semibold">
                    LinkedIn
                  </h3>

                  <p className="text-slate-300">
                    Swarali Varghade
                  </p>
                </div>
              </div>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/SwaraliVarghade"
              target="_blank"
              rel="noreferrer"
              className="glass rounded-2xl p-6 hover:border-cyan-400 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <FaGithub className="text-cyan-400 text-2xl" />

                <div>
                  <h3 className="font-semibold">
                    GitHub
                  </h3>

                  <p className="text-slate-300">
                    @SwaraliVarghade
                  </p>
                </div>
              </div>
            </a>

            {/* Location */}
            <div className="glass rounded-2xl p-6 hover:border-cyan-400 transition-all duration-300">
              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-cyan-400 text-2xl" />

                <div>
                  <h3 className="font-semibold">
                    Location
                  </h3>

                  <p className="text-slate-300">
                    Pune, Maharashtra, India
                  </p>
                </div>
              </div>
            </div>

            {/* Career Focus */}
            <div className="glass rounded-2xl p-6 hover:border-cyan-400 transition-all duration-300">
              <div className="flex items-center gap-4">
                <FaBriefcase className="text-cyan-400 text-2xl" />

                <div>
                  <h3 className="font-semibold">
                    Career Focus
                  </h3>

                  <p className="text-slate-300">
                    Java Developer • Full Stack Developer
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
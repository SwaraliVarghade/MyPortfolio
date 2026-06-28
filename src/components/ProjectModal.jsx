function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">

      <div
        className="
          glass
          w-full
          max-w-3xl
          max-h-[90vh]
          overflow-y-auto
          rounded-3xl
          p-5 md:p-8
          relative
        "
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="
            absolute
            top-4
            right-4
            text-xl
            md:text-2xl
            hover:text-cyan-400
            transition
          "
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-2xl md:text-4xl font-bold text-cyan-400 pr-8">
          {project.title}
        </h2>

        {/* Description */}
        <p className="mt-4 text-slate-300 text-sm md:text-base leading-7">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-6">
          <h3 className="font-bold text-lg md:text-xl">
            Technologies Used
          </h3>

          <div className="flex flex-wrap gap-2 mt-3">
            {project.tech.split(",").map((tech) => (
              <span
                key={tech}
                className="bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-sm"
              >
                {tech.trim()}
              </span>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="mt-6">
          <h3 className="font-bold text-lg md:text-xl mb-3">
            Key Features
          </h3>

          <ul className="space-y-3">
            {project.features.map((feature, index) => (
              <li
                key={index}
                className="flex gap-3 items-start"
              >
                <span className="text-cyan-400 mt-1">✓</span>
                <span className="text-slate-300">
                  {feature}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* GitHub Button */}
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="
            mt-8
            block
            w-full
            text-center
            bg-cyan-500
            hover:bg-cyan-600
            px-6
            py-3
            rounded-xl
            transition
            font-medium
          "
        >
          View Source Code
        </a>
      </div>
    </div>
  );
}

export default ProjectModal;
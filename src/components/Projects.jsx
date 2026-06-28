import { useState } from "react";
import ProjectModal from "./ProjectModal";

const projects = [
  {
    title: "QualiMatch",
    tech: "Java, JSP, Servlet, MySQL, Bootstrap",

    description:
      "A recruitment and assessment platform that streamlines the hiring process by enabling HR professionals to create exams, evaluate candidates, and analyze personality traits.",

   features: [
    "Candidate Registration & Profile Management",
    "HR & Recruiter Dashboard",
    "Job Posting and Management",
    "Candidate Assessment & Evaluation",
    "Personality-Based Candidate Analysis",
    "Automated Candidate Shortlisting",
    "Result & Performance Tracking",
    "Recruitment Workflow Management"
    ],

    github: "https://github.com/SwaraliVarghade/Qualimatch-Candidate-assessment-tool-"
  },

  {
    title: "SocioSphere",
    tech: "React.js, Redux Toolkit, REST APIs, Tailwind CSS, Java, MySQL",

    description:
        "A comprehensive society management platform designed to streamline communication, event management, maintenance tracking, and resident services within residential communities. (Currently working on it)",

    features: [
        "Resident Registration & Management",
        "Society Notice Board",
        "Event & Activity Management",
        "Maintenance Request Tracking",
        "Visitor Management System",
        "Role-Based Access Control",
        "Responsive Dashboard",
        "REST API Integration"
    ],

    github: "https://github.com/SwaraliVarghade/SocioSphere"
  },

  {
    title: "ShopNow",
    tech: "React.js, Redux Toolkit, JavaScript, CSS, REST APIs",

    description:
        "A modern e-commerce web application built with React and Redux Toolkit, providing a seamless shopping experience through dynamic product browsing, efficient state management, and responsive user interfaces.",

    features: [
        "Product Catalog & Listing",
        "Product Search & Filtering",
        "Shopping Cart Management",
        "Redux Toolkit State Management",
        "Responsive User Interface",
        "Dynamic Product Details",
        "API Integration",
        "Category-Based Product Browsing"
    ],

    github: "https://github.com/SwaraliVarghade/ShopNow"
    },

  {
    title: "Whack-a-Mole Game",
    tech: "HTML, CSS, JavaScript",

    description:
      "An interactive browser-based game where players score points by hitting randomly appearing moles within a limited time.",

    features: [
      "Dynamic Score Tracking",
      "Timer Functionality",
      "Randomized Mole Generation",
      "Interactive Gameplay",
      "Responsive Design"
    ],

    github: "https://github.com/SwaraliVarghade/Whack-A-Mole-Game"
  },
];

function Projects(){
    const [selectedProject, setSelectedProject] = useState(null);

  return(
    <section
      id="projects"
      className="py-24"
    >

      <h2 className="text-center text-5xl font-bold mb-16">
        Projects
      </h2>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">

    {projects.map((project) => (
      <div
        key={project.title}
        className="glass rounded-2xl p-6 md:p-8 hover:-translate-y-2 transition-all duration-300 flex flex-col"
      >

      <div className="flex justify-between items-start">

        <h3 className="text-2xl font-bold">
          {project.title}
        </h3>

        {project.title === "QualiMatch" && (
          <span className="bg-cyan-500 text-xs px-3 py-1 rounded-full">
            Featured
          </span>
        )}

        {project.title === "SocioSphere" && (
          <span className="bg-yellow-500 text-xs px-3 py-1 rounded-full">
            In Progress
          </span>
        )}

      </div>

      <p className="mt-3 text-cyan-400 text-sm">
        {project.tech}
      </p>

      <p className="mt-4 text-slate-300 flex-grow">
        {project.description}
      </p>

      <button
        onClick={() => setSelectedProject(project)}
        className="mt-6 bg-cyan-500 hover:bg-cyan-600 px-5 py-3 rounded-lg transition"
      >
        View Details
      </button>

    </div>
  ))}

</div>
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        />

    </section>
  )
}

export default Projects;
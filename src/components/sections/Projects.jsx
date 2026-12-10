
import React from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import {
  ExternalLink,
  Github,
  Code2,
  Layers,
} from "lucide-react";

export const Projects = () => {
  const projects = [
    {
      title: "LedgerLite",
      category: "Full-Stack Web Application",
      description:
        "A lightweight MERN-based application designed to simplify work, client, and payment management. Built with a focus on organized workflows, data management, and a clean user experience.",
      tech: [
        "React",
        "Node.js",
        "MongoDB",
        "TypeScript",
        "REST APIs",
      ],
      liveLink: "https://ledgerlite-et-k88d.onrender.com",
      githubLink:
        "https://github.com/anukritigupta07/LedgerLite",
      highlights: [
        "Full-stack application architecture",
        "Client and payment management",
        "Database-driven functionality",
      ],
    },
    {
      title: "Fixify",
      category: "Full-Stack Service Platform",
      description:
        "A service platform connecting users with skilled professionals for reliable service requests. Developed using the MERN stack with a focus on frontend-backend integration and API-driven functionality.",
      tech: [
        "React",
        "JavaScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST APIs",
      ],
      liveLink: "https://fixify-frontend.onrender.com/",
      githubLink:
        "https://github.com/anukritigupta07/Fixify",
      highlights: [
        "Frontend and backend integration",
        "REST API development",
        "MongoDB database integration",
      ],
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20 bg-linear-to-br from-black via-slate-950 to-blue-950 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>

        <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      </div>

      <RevealOnScroll>
        <div className="max-w-6xl mx-auto px-6 relative z-10">

          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-linear-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-full text-sm font-medium text-blue-300">
                <Code2 size={15} className="inline mr-2" />
                Things I've Built
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-linear-to-r from-blue-400 via-cyan-400 to-sky-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>

            <p className="text-blue-200/70 text-lg max-w-2xl mx-auto">
              A collection of applications I've developed while
              exploring full-stack development, backend systems,
              and real-world problem solving.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {projects.map((project, index) => (
              <div
                key={project.title}
                className="group backdrop-blur-xl bg-linear-to-br from-white/5 to-white/2 border border-blue-500/20 rounded-2xl p-8 hover:border-cyan-500/40 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-2"
              >

                {/* Project Number & Category */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl font-bold text-blue-500/30">
                    0{index + 1}
                  </span>

                  <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                    {project.category}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h3>

                {/* Project Description */}
                <p className="text-blue-200/70 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Project Highlights */}
                <div className="mb-7">
                  <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <Layers size={16} className="text-cyan-400" />
                    Key Highlights
                  </h4>

                  <ul className="space-y-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-3 text-sm text-blue-200/70"
                      >
                        <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full shrink-0"></span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="mb-8">
                  <h4 className="text-sm font-semibold text-white mb-3">
                    Technologies Used
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="bg-linear-to-r from-blue-500/10 to-cyan-500/10 text-cyan-300 border border-blue-500/30 py-1.5 px-3 rounded-lg text-sm font-medium hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Links */}
                <div className="flex flex-wrap items-center gap-5 pt-5 border-t border-blue-500/20">

                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-300 hover:text-cyan-400 transition-colors font-medium group/link"
                  >
                    <ExternalLink size={18} />
                    <span className="group-hover/link:underline">
                      Live Demo
                    </span>
                  </a>

                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-300 hover:text-cyan-400 transition-colors font-medium group/link"
                  >
                    <Github size={18} />
                    <span className="group-hover/link:underline">
                      Source Code
                    </span>
                  </a>

                </div>
              </div>
            ))}

          </div>

          {/* Bottom Section */}
          <div className="mt-16 text-center">
            <p className="text-blue-200/70 mb-5">
              More projects, experiments and deployments coming soon.
            </p>

            <a
              href="https://github.com/anukritigupta07"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3 border border-blue-500/30 text-cyan-300 rounded-xl font-semibold hover:bg-blue-500/10 hover:border-cyan-500/50 transition-all duration-300"
            >
              <Github size={19} />
              Explore My GitHub
              <ExternalLink size={16} />
            </a>
          </div>

        </div>
      </RevealOnScroll>
    </section>
  );
};


import React from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import {
  ExternalLink,
  Github,
  Code2,
  Layers,
  Cloud,
  Bot,
  Database,
  ArrowUpRight,
} from "lucide-react";

export const Projects = () => {
  const projects = [
    {
      title: "VEYRA.AI",
      category: "AI Multi-Agent & DevOps Platform",
      status: "In Progress",
      description:
        "An ongoing multi-agent AI system designed to coordinate multiple intelligent agents and AI services. The project explores AI orchestration, backend architecture, infrastructure automation, and DevOps engineering.",
      tech: [
        "Multi-Agent AI",
        "AI Orchestration",
        "Backend Engineering",
        "DevOps",
        "Cloud Infrastructure",
      ],
      highlights: [
        "Multi-agent AI system architecture",
        "Coordination of multiple AI agents",
        "Backend and service integration",
        "Infrastructure and deployment engineering",
      ],
      icon: Bot,
      liveLink: "",
      githubLink: "",
    },
    {
      title: "LedgerLite",
      category: "Full-Stack Web Application",
      status: "Completed",
      description:
        "A lightweight MERN-based application designed to simplify work, client, and payment management. Built with a focus on organized workflows, data management, and a clean user experience.",
      tech: [
        "React",
        "Node.js",
        "MongoDB",
        "TypeScript",
        "REST APIs",
      ],
      highlights: [
        "Full-stack application architecture",
        "Client and payment management",
        "Database-driven functionality",
      ],
      icon: Database,
      liveLink: "https://ledgerlite-et-k88d.onrender.com",
      githubLink:
        "https://github.com/anukritigupta07/LedgerLite",
    },
    {
      title: "Fixify",
      category: "Full-Stack Service Platform",
      status: "Completed",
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
      highlights: [
        "Frontend and backend integration",
        "REST API development",
        "MongoDB database integration",
      ],
      icon: Layers,
      liveLink: "https://fixify-frontend.onrender.com/",
      githubLink:
        "https://github.com/anukritigupta07/Fixify",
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

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl"></div>
      </div>

      <RevealOnScroll>
        <div className="max-w-6xl mx-auto px-6 relative z-10">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-linear-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-full text-sm font-medium text-blue-300">
                <Code2
                  size={15}
                  className="inline mr-2"
                />
                Things I've Built & Building
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-linear-to-r from-blue-400 via-cyan-400 to-sky-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>

            <p className="text-blue-200/70 text-lg max-w-2xl mx-auto">
              Exploring full-stack development, AI systems,
              cloud infrastructure, and DevOps through
              hands-on projects.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {projects.map((project, index) => {
              const Icon = project.icon;

              return (
                <div
                  key={project.title}
                  className={`group backdrop-blur-xl bg-linear-to-br from-white/5 to-white/2 border rounded-2xl p-8 hover:border-cyan-500/40 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-2 ${
                    index === 0
                      ? "border-cyan-500/30 lg:col-span-2"
                      : "border-blue-500/20"
                  }`}
                >

                  {/* Project Top */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-linear-to-br from-blue-500/20 to-cyan-500/20 rounded-xl">
                        <Icon
                          size={26}
                          className="text-cyan-400"
                        />
                      </div>

                      <span className="text-sm font-medium text-blue-300">
                        PROJECT 0{index + 1}
                      </span>
                    </div>

                    <span
                      className={`px-3 py-1.5 text-xs font-semibold rounded-full border ${
                        project.status === "In Progress"
                          ? "bg-yellow-500/10 text-yellow-300 border-yellow-500/30"
                          : "bg-green-500/10 text-green-300 border-green-500/30"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Project Title */}
                  <div className="mb-3">
                    <p className="text-sm text-cyan-400 mb-2">
                      {project.category}
                    </p>

                    <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-blue-200/70 mb-7 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div className="mb-7">
                    <h4 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                      <Layers
                        size={17}
                        className="text-cyan-400"
                      />
                      Key Highlights
                    </h4>

                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 text-sm text-blue-200/70"
                        >
                          <span className="w-1.5 h-1.5 mt-1.5 bg-cyan-400 rounded-full shrink-0"></span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-white mb-3">
                      Technologies & Concepts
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
                  {(project.liveLink || project.githubLink) && (
                    <div className="flex flex-wrap items-center gap-6 pt-5 border-t border-blue-500/20">

                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-blue-300 hover:text-cyan-400 transition-colors font-medium"
                        >
                          <ExternalLink size={18} />
                          Live Demo
                          <ArrowUpRight size={15} />
                        </a>
                      )}

                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-blue-300 hover:text-cyan-400 transition-colors font-medium"
                        >
                          <Github size={18} />
                          Source Code
                          <ArrowUpRight size={15} />
                        </a>
                      )}

                    </div>
                  )}

                  {/* VEYRA.AI Development Note */}
                  {project.status === "In Progress" && (
                    <div className="mt-5 flex items-center gap-2 text-sm text-cyan-300/70">
                      <Cloud size={16} />
                      <span>
                        Currently under active development
                      </span>
                    </div>
                  )}

                </div>
              );
            })}

          </div>

          {/* GitHub Section */}
          <div className="mt-16 text-center">
            <p className="text-blue-200/70 mb-5">
              Building, experimenting, and learning through code.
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

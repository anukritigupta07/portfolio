
import React from "react";
import { RevealOnScroll } from "../RevealOnScroll";
import {
  Code2,
  Database,
  Cloud,
  Terminal,
  GitBranch,
  Wrench,
} from "lucide-react";

export const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: Code2,
      description: "Building responsive and interactive interfaces",
      skills: [
        "React",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Vite",
      ],
    },
    {
      title: "Backend Development",
      icon: Database,
      description: "Developing server-side applications and APIs",
      skills: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST APIs",
        "JWT Authentication",
        "Firebase Authentication",
      ],
    },
    {
      title: "DevOps & Cloud",
      icon: Cloud,
      description: "Exploring infrastructure, deployment and automation",
      skills: [
        "AWS EC2",
        "Docker",
        "Docker Compose",
        "Ansible",
        "CI/CD",
        "Nginx",
      ],
    },
    {
      title: "Linux & Systems",
      icon: Terminal,
      description: "Working with Linux environments and system administration",
      skills: [
        "Linux",
        "Ubuntu",
        "Bash",
        "Shell Commands",
        "Package Management",
        "SSH",
      ],
    },
    {
      title: "Version Control",
      icon: GitBranch,
      description: "Managing source code and collaborative workflows",
      skills: [
        "Git",
        "GitHub",
        "Git Branching",
        "GitHub Actions",
      ],
    },
    {
      title: "Development Tools",
      icon: Wrench,
      description: "Tools used in development and testing workflows",
      skills: [
        "VS Code",
        "Postman",
        "npm",
        "Firebase",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen flex items-center justify-center py-20 bg-linear-to-br from-black via-slate-950 to-blue-950 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>

        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      <RevealOnScroll>
        <div className="max-w-6xl mx-auto px-6 relative z-10">

          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-linear-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-full text-sm font-medium text-blue-300">
                🛠️ My Technical Toolkit
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-linear-to-r from-blue-400 via-cyan-400 to-sky-400 bg-clip-text text-transparent">
              Skills & Technologies
            </h2>

            <p className="text-blue-200/70 text-lg max-w-2xl mx-auto">
              Technologies and tools I use while building applications,
              working with infrastructure, and exploring automation.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {skillCategories.map((category, index) => {
              const Icon = category.icon;

              return (
                <div
                  key={index}
                  className="group backdrop-blur-xl bg-linear-to-br from-white/5 to-white/2 border border-blue-500/20 rounded-2xl p-7 hover:border-cyan-500/50 hover:-translate-y-2 transition-all duration-300"
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-5">
                    <div className="p-3 bg-linear-to-br from-blue-500/20 to-cyan-500/20 rounded-xl group-hover:scale-110 transition-transform">
                      <Icon
                        size={25}
                        className="text-cyan-400"
                      />
                    </div>

                    <h3 className="text-xl font-bold text-white">
                      {category.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-blue-200/60 mb-6">
                    {category.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-2 text-sm font-medium rounded-lg bg-blue-500/10 text-cyan-300 border border-blue-500/20 hover:bg-cyan-500/10 hover:border-cyan-500/50 transition-all"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}

          </div>

          {/* Bottom Note */}
          <div className="mt-12 text-center">
            <p className="text-blue-200/60 text-sm">
              Always learning, building, experimenting and improving.
            </p>
          </div>

        </div>
      </RevealOnScroll>
    </section>
  );
};


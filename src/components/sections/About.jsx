
import { RevealOnScroll } from "../RevealOnScroll";
import {
  Code2,
  Database,
  GraduationCap,
  Award,
  Download,
  Cloud,
  Terminal,
  GitBranch,
} from "lucide-react";

export const About = () => {
  const frontendSkills = [
    "React",
    "JavaScript",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Vite",
  ];

  const backendSkills = [
    "Node.js",
    "Express.js",
    "MongoDB",
    "REST APIs",
    "JWT Authentication",
    "Firebase Authentication",
  ];

  const devopsSkills = [
    "Linux",
    "AWS EC2",
    "Docker",
    "Docker Compose",
    "Ansible",
    "GitHub Actions",
    "CI/CD",
    "Nginx",
  ];

  const toolsSkills = [
    "Git",
    "GitHub",
    "Postman",
    "VS Code",
  ];

  const highlights = [
    "Building full-stack applications using the MERN stack",
    "Working with Linux, AWS EC2 and cloud infrastructure",
    "Learning infrastructure automation using Ansible and Docker",
    "Exploring CI/CD pipelines and automated deployments",
  ];

  const SkillCard = ({ icon: Icon, title, skills }) => (
    <div className="backdrop-blur-xl bg-linear-to-br from-white/5 to-white/2 border border-blue-500/20 rounded-2xl p-8 hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-linear-to-br from-blue-500/20 to-cyan-500/20 rounded-lg">
          <Icon size={24} className="text-cyan-400" />
        </div>
        <h3 className="text-2xl font-bold text-white">{title}</h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {skills.map((tech) => (
          <span
            key={tech}
            className="bg-linear-to-r from-blue-500/10 to-cyan-500/10 text-cyan-300 border border-blue-500/30 py-2 px-4 rounded-lg text-sm font-medium hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20 bg-linear-to-br from-black via-slate-950 to-blue-950 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>

        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-700"></div>
      </div>

      <RevealOnScroll>
        <div className="max-w-6xl mx-auto px-6 relative z-10">

          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 bg-linear-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-full text-sm font-medium text-blue-300">
                👩‍💻 Get to Know Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-linear-to-r from-blue-400 via-cyan-400 to-sky-400 bg-clip-text text-transparent">
              About Me
            </h2>

            <p className="text-blue-200/70 text-lg max-w-2xl mx-auto">
              Full-Stack Developer | DevOps Enthusiast
            </p>
          </div>

          {/* Introduction */}
          <div className="backdrop-blur-xl bg-linear-to-br from-white/5 to-white/2 border border-blue-500/20 rounded-2xl p-8 mb-8 hover:border-cyan-500/40 transition-all">
            <p className="text-blue-200/80 text-lg leading-relaxed">
              I'm an Information Technology graduate with a strong
              interest in full-stack development, cloud computing,
              and DevOps. I enjoy building scalable web applications
              using the MERN stack and exploring how applications
              are deployed, automated, and maintained in real-world
              environments.

              <br />
              <br />

              Currently, I'm strengthening my expertise in Linux,
              AWS, Docker, Ansible, and CI/CD pipelines while
              working on projects that combine software development
              with infrastructure and automation. I believe in
              understanding not just how to build applications,
              but also how to deploy and manage them efficiently.
            </p>
          </div>

          {/* Skills Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

            <SkillCard
              icon={Code2}
              title="Frontend Development"
              skills={frontendSkills}
            />

            <SkillCard
              icon={Database}
              title="Backend Development"
              skills={backendSkills}
            />

            <SkillCard
              icon={Cloud}
              title="DevOps & Cloud"
              skills={devopsSkills}
            />

            <SkillCard
              icon={GitBranch}
              title="Tools & Technologies"
              skills={toolsSkills}
            />

          </div>

          {/* Education & Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Education */}
            <div className="backdrop-blur-xl bg-linear-to-br from-white/5 to-white/2 border border-blue-500/20 rounded-2xl p-8 hover:border-cyan-500/40 hover:-translate-y-1 transition-all">

              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-linear-to-br from-blue-500/20 to-cyan-500/20 rounded-lg">
                  <GraduationCap
                    size={24}
                    className="text-cyan-400"
                  />
                </div>

                <h3 className="text-2xl font-bold text-white">
                  Education
                </h3>
              </div>

              <div className="space-y-4 text-blue-200/80">

                <div>
                  <h4 className="font-semibold text-white text-lg mb-1">
                    B.Tech in Information Technology
                  </h4>

                  <p className="text-blue-300/70 mb-2">
                    Buddha Institute of Technology
                  </p>

                  <p className="text-sm text-blue-400/60">
                    2022 - 2026
                  </p>

                  <p className="text-sm text-cyan-400 mt-2">
                    CGPA: 8.0 / 10
                  </p>
                </div>

                <div className="pt-4 border-t border-blue-500/20">
                  <p className="text-sm text-blue-200/70">
                    <strong>Relevant Coursework:</strong>{" "}
                    Data Structures & Algorithms, Database
                    Management Systems, Web Development,
                    Operating Systems, Computer Networks
                    and Software Engineering.
                  </p>
                </div>

              </div>
            </div>

            {/* Highlights */}
            <div className="backdrop-blur-xl bg-linear-to-br from-white/5 to-white/2 border border-blue-500/20 rounded-2xl p-8 hover:border-cyan-500/40 hover:-translate-y-1 transition-all">

              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-linear-to-br from-blue-500/20 to-cyan-500/20 rounded-lg">
                  <Award size={24} className="text-cyan-400" />
                </div>

                <h3 className="text-2xl font-bold text-white">
                  Highlights
                </h3>
              </div>

              <ul className="space-y-4 text-blue-200/80">
                {highlights.map((highlight, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <div className="mt-2 shrink-0">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                    </div>

                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-12 text-center">

            <p className="text-blue-200/70 mb-4">
              Want to know more about my experience and projects?
            </p>

            <a
              href="/Anukriti_Gupta.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-linear-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:from-blue-500 hover:to-cyan-500 hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 transform hover:scale-105"
            >
              <Download size={20} />
              View Resume
            </a>

          </div>

        </div>
      </RevealOnScroll>
    </section>
  );
};

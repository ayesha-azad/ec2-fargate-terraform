import React from "react";

const About = () => {
  const stats = [
    {
      value: "3+",
      label: "Years Experience",
      color: "text-blue-400",
      delay: "0s",
    },
    {
      value: "50+",
      label: "Projects",
      color: "text-purple-400",
      delay: "0.2s",
    },
    {
      value: "20+",
      label: "Clients",
      color: "text-pink-400",
      delay: "0.4s",
    },
    {
      value: "99.9%",
      label: "Uptime",
      color: "text-green-400",
      delay: "0.6s",
    },
  ];

  const highlights = [
    {
      title: "Infrastructure as Code",
      description:
        "Automating cloud infrastructure with Terraform and Ansible for scalable deployments",
      icon: "🏗️",
    },
    {
      title: "Container Orchestration",
      description:
        "Managing production Kubernetes clusters and Docker containers at scale",
      icon: "🐳",
    },
    {
      title: "Monitoring & Observability",
      description:
        "Building comprehensive monitoring stacks with Prometheus, Grafana, and logging solutions",
      icon: "📊",
    },
    {
      title: "CI/CD Pipelines",
      description:
        "Implementing automated deployment pipelines with integrated security testing",
      icon: "🔄",
    },
  ];

  return (
    <section id="about" className="py-20 px-6 bg-slate-800/30">
      <div className="max-w-7xl mx-auto">
        {/* About Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto mb-8"></div>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Passionate DevOps engineer with expertise in cloud infrastructure,
            containerization, and automation. I specialize in designing and
            implementing scalable, resilient systems using modern tools and
            practices. From Kubernetes clusters to monitoring stacks, I build
            the foundation that keeps applications running smoothly.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="animate-fade-in-up text-center p-6 bg-slate-800/50 rounded-xl border border-slate-700 hover:border-blue-500 transition-all duration-300"
              style={{ animationDelay: stat.delay }}
            >
              <h3
                className={`text-4xl md:text-5xl font-bold ${stat.color} mb-2`}
              >
                {stat.value}
              </h3>
              <p className="text-gray-400 text-sm md:text-base">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className="animate-fade-in-up group bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-105"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="flex items-start space-x-4">
                <span className="text-3xl">{item.icon}</span>
                <div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Experience Timeline */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h3>

          <div className="space-y-8">
            {/* DevOps Engineer */}
            <div className="animate-fade-in-up border-l-2 border-blue-500 pl-6 py-2">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="text-blue-400 font-semibold">
                  Apr 2023 - Present · 3 yrs 1 mo
                </span>
                <span className="px-3 py-1 text-xs bg-blue-500/20 text-blue-400 rounded-full">
                  Full-time
                </span>
              </div>
              <h4 className="text-xl font-bold mb-1">DevOps Engineer</h4>
              <p className="text-gray-400 mb-3">
                Ewarenet · Islāmābād, Pakistan · Remote
              </p>
              <div className="text-gray-400 space-y-2">
                <p>
                  • Bridge the gap between development and operations by using
                  automation infrastructure and security
                </p>
                <p>
                  • Optimise AWS cloud resources and employ Infrastructure as
                  Code (IaC) tools using Ansible and Terraform to ensure
                  scalability and reliability through automation
                </p>
                <p>
                  • Build and improve continuous integration and deployment
                  pipelines to accelerate software delivery
                </p>
                <p>
                  • Use alerting, monitoring, and logging to ensure system
                  availability and troubleshoot production bottlenecks
                </p>
                <p>• Manage containerisation using Kubernetes and Docker</p>
                <p>
                  • Integrate automated security testing and compliance checks
                  in DevOps pipelines
                </p>
              </div>
            </div>

            {/* DevOps Intern */}
            <div
              className="animate-fade-in-up border-l-2 border-purple-500 pl-6 py-2"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="text-purple-400 font-semibold">
                  Jan 2023 - Mar 2023 · 3 mos
                </span>
                <span className="px-3 py-1 text-xs bg-purple-500/20 text-purple-400 rounded-full">
                  Internship
                </span>
              </div>
              <h4 className="text-xl font-bold mb-1">DevOps Intern</h4>
              <p className="text-gray-400 mb-3">
                Ewarenet · Islāmābād, Pakistan · Remote
              </p>
              <div className="text-gray-400 space-y-2">
                <p>
                  • Helped bridge IT operations and development using automation
                </p>
                <p>• Managed cloud infrastructure mainly in AWS</p>
                <p>• Supported the team in building CI/CD pipelines</p>
                <p>
                  • Performed bash scripting and system monitoring using Grafana
                </p>
                <p>
                  • Carried out containerization and orchestration using Docker
                  and Kubernetes
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-16 text-center">
          <h3 className="text-3xl font-bold mb-8">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Tech Stack
            </span>
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "AWS",
              "Terraform",
              "Ansible",
              "Kubernetes",
              "Docker",
              "CI/CD",
              "Prometheus",
              "Grafana",
              "Bash Scripting",
              "Security Testing",
              "Compliance",
            ].map((tech, index) => (
              <span
                key={tech}
                className="animate-fade-in-up px-6 py-3 bg-slate-800/50 border border-slate-700 rounded-full text-sm font-semibold hover:border-blue-500 hover:text-blue-400 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

import React, { useState, useEffect } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import About from "./components/About";
import {
  Server,
  Cloud,
  Shield,
  Database,
  GitBranch,
  Activity,
  Container,
  Network,
} from "lucide-react";

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const skills = [
    {
      name: "Linux",
      icon: <Server className="w-8 h-8" />,
      description:
        "Expert in Linux system administration, shell scripting, and performance optimization",
      color: "from-yellow-400 to-orange-500",
    },
    {
      name: "Docker",
      icon: <Container className="w-8 h-8" />,
      description:
        "Containerization, Docker Compose, multi-stage builds, and image optimization",
      color: "from-blue-400 to-blue-600",
    },
    {
      name: "Kubernetes",
      icon: <Network className="w-8 h-8" />,
      description:
        "Orchestration, pod management, service mesh, and cluster administration",
      color: "from-purple-400 to-purple-600",
    },
    {
      name: "AWS",
      icon: <Cloud className="w-8 h-8" />,
      description: "EC2, S3, Lambda, VPC, IAM, and cloud architecture design",
      color: "from-orange-400 to-red-500",
    },
    {
      name: "Terraform",
      icon: <GitBranch className="w-8 h-8" />,
      description:
        "Infrastructure as Code, modules, state management, and automated provisioning",
      color: "from-green-400 to-emerald-500",
    },
    {
      name: "Networking",
      icon: <Shield className="w-8 h-8" />,
      description:
        "TCP/IP, DNS, load balancing, firewalls, and network security",
      color: "from-cyan-400 to-blue-500",
    },
    {
      name: "ArgoCD",
      icon: <GitBranch className="w-8 h-8" />,
      description:
        "GitOps workflows, continuous deployment, and application management",
      color: "from-red-400 to-pink-500",
    },
    {
      name: "Prometheus",
      icon: <Activity className="w-8 h-8" />,
      description:
        "Metrics collection, alerting rules, and monitoring infrastructure",
      color: "from-indigo-400 to-indigo-600",
    },
    {
      name: "Grafana",
      icon: <Database className="w-8 h-8" />,
      description:
        "Dashboard creation, data visualization, and observability platforms",
      color: "from-teal-400 to-teal-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <Header
        isScrolled={isScrolled}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      <Hero />
      <Skills skills={skills} />
      <About />
      <Footer />
    </div>
  );
};

export default App;

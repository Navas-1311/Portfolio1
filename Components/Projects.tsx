import Image from "next/image";
const projects = [
  {
    title: "Driver Distraction Monitoring",
    image: "/projects/driver-monitoring.jpg",
    tech: "YOLOv8 • MediaPipe • OpenCV",
    github: "https://github.com/Navas-1311/Driver___.git",
    description:
      "Real-time driver safety monitoring system with 92%+ detection accuracy.",
  },

  {
    title: "Collaborative Document Editor",
    image: "/projects/collaborative-editor.jpg",
    tech: "React • Node.js • Socket.io",
    description:
      "Multi-user collaborative editor with sub-100ms synchronization.",
  },

  {
    title: "AI Shopping Assistant",
    image: "/projects/ai-shopping.jpg",
    tech: "Gemini API • React",
    description:
      "AI-powered recommendation platform reducing research time.",
  },

  {
    title: "User Management Web Application",
    image: "/projects/user-management.jpg",
    tech: "React • Node.js • Express • SQL",
    description:
      "Secure enterprise-style dashboard featuring JWT authentication, RBAC, bcrypt hashing, and CRUD operations.",
  },

  {
    title: "Time Tracking Chrome Extension",
    image: "/projects/chrome-extension.jpg",
    tech: "JavaScript • Chrome APIs • Chart.js",
    description:
      "Productivity-focused browser extension with focus sessions, site blocking, and analytics tracking.",
  },

  {
    title: "Real-Time Group Chat Platform",
    image: "/projects/chat-app.jpg",
    tech: "React • Node.js • Socket.io",
    description:
      "Live chat application supporting multiple users with instant message delivery and room-based communication.",
  },
];


import SectionTitle from "./SectionTitle";
export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle title="Projects" />

        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project.title}
              className="glass rounded-3xl p-8 hover:scale-105 hover:border-purple-500 transition-all duration-300"
            >

  <Image
    src={project.image}
    alt={project.title}
    width={800}
    height={500}
    className="rounded-2xl mb-4 w-full h-48 object-cover"
  />

              <p className="text-purple-400 mb-3">
                {project.tech}
              </p>

              <h3 className="text-2xl font-bold">
                {project.title}
              </h3>

              <p className="text-zinc-400 mt-4">
                {project.description}
              </p>
            </div>
          ))}

        </div>

      </div>
      
    </section>
  );
}
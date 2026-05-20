export const Projects = () => {

  const projects = [

     {
      title: "Hospital Management System",
      description:
        "Full-stack hospital management system built with the MERN stack. Features patient management, appointment scheduling, hospital workflow handling, and real-time updates using Socket.IO.",

      tech: [
        "MongoDB",
        "Express.js",
        "React",
        "Node.js",
        "Socket.IO",
        "Tailwind CSS",
      ],

      github: "https://github.com/shopnil9826/hospital-management-system",
      live: "https://hospital-management-system-eight-lemon.vercel.app/",
    },
    
    
    {
      title: "Quran Web Application",
      description:
        "Developed a Quran reading web application with 114 Surahs, translation support, advanced search, and customizable reading settings. Built using Next.js frontend and Hono backend API with SSG optimization.",

      tech: [
        "Next.js",
        "Node.js",
        "Hono",
        "SSG",
        "Tailwind CSS",
        "Vercel",
        "Render",
      ],

      github: "https://github.com/shopnil9826/quran-web-app",
      live: "https://quran-web-app-frontend-lilac.vercel.app/",
    },

    {
      title: "WhatsApp API Gateway",
      description:
        "Built a scalable WhatsApp API Gateway using NestJS with REST API and Socket.IO support. Features QR authentication, real-time status updates, session persistence, and WhatsApp messaging integration.",

      tech: [
        "NestJS",
        "Socket.IO",
        "REST API",
        "TypeScript",
        "WhatsApp Web API",
      ],

      github: "https://github.com/shopnil9826/whatsapp-api-service",
      live: "https://whatsapp-api-service.vercel.app/",
    },

    {
      title: "Admin Dashboard",
      description:
        "A modern and responsive admin dashboard built with Next.js, React, and Tailwind CSS. Includes product management, order tracking, analytics charts, and smooth UI animations.",

      tech: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Recharts",
        "Framer Motion",
      ],

      github: "https://github.com/shopnil9826/admin--Dashboard",
      live: "https://mini-dashboard-watheta-eight.vercel.app/",
    },

    {
      title: "Coffee Landing Page",
      description:
        "Modern coffee shop landing page built with React, Redux, and Tailwind CSS. Features responsive design, smooth animations, interactive UI, product catalog, and shopping cart functionality with optimized performance.",

      tech: [
        "React",
        "Redux Toolkit",
        "Tailwind CSS",
        "Framer Motion",
        "Responsive Design",
      ],

      github: "https://github.com/shopnil9826/coffee-landing-page-using-reactjs-redux-and-tailwind-css",
      live: "https://coffee-landing-page-using-reactjs-r.vercel.app/",
    }
  ];

  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <div className="max-w-5xl mx-auto px-4">

        <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
          Featured Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {projects.map((project, index) => (

            <div
              key={index}
              className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all"
            >

              <h3 className="text-xl font-bold mb-2">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">

                {project.tech.map((tech, key) => (

                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 transition"
                  >
                    {tech}
                  </span>

                ))}

              </div>

              <div className="flex gap-4">
              <div className="flex justify-end gap-4 left-0">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition"
                >
                  Live Demo
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 transition"
                >
                  GitHub
                </a>
                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};
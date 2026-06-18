export const About = () => {
 
const frontendSkills = [
  { name: "HTML5" },
  { name: "CSS3" },
  { name: "JavaScript" },
  { name: "Type:Script" },

  { name: "React.js" },
  { name: "Next.js" },
  { name: "Redux Toolkit" },

  { name: "Tailwind CSS" },
  { name: "Shadcn UI" },
  { name: "Framer Motion" },
  { name: "Lucide React" },
  { name: "Recharts" },
  { name: "Responsive Design" },
  { name: "Cross-Browser Compatibility" },
  { name: "Frontend Performance Optimization" },


];

const backendSkills = [
  { name: "Node.js" },
  { name: "Express.js" },
  { name: "NestJS" },
    { name: "WebSockets" },
    { name: "REST API Integration" },
  { name: "JWT Authentication" },
  { name: "WebRTC" },
  { name: "Screen Sharing" },
  { name: "Real-time Notifications" },

  { name: "Appointment Booking Systems" },
  { name: "Video Consultation Systems" },

  { name: "PostgreSQL", icon: "fas fa-database" },
  { name: "MongoDB", icon: "fas fa-database" },
  { name: "Redis", icon: "fas fa-database" },

  { name: "REST APIs" },
  { name: "Payment Gateway Integration" },
  { name: "Stripe" },
  { name: "Multi-role Architecture" },
  { name: "Backend Performance Optimization" },
  { name: "Full Stack Web Applications" },
  { name: "Software Solutions" },
];

const toolsAndTechnologies = [
  { name: "AWS" },
  { name: "Docker" },
  { name: "Nginx" },
  { name: "Git" },
  { name: "Agile Team Collaboration" },
];

const programmingLanguages = [
  { name: "JavaScript" },
  { name: "TypeScript" },
  { name: "C" },
];

return (
<section id="about" className="min-h-screen flex items-center justify-center py-20">
<div className="max-w-3xl mx-auto px-4">
    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
        {" "}
        About Me
        </h2>
        <div className="glass rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all ">
            <p className="text-gray-300 mb-6">
Full Stack Developer experienced in React, Next.js, Node.js, Express, and MongoDB. Skilled in building scalable web apps, REST APIs, and authentication systems. Strong in clean code, performance optimization, and continuous learning.
</p>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">

  {/* Frontend */}
  <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
    <h3 className="text-xl font-bold mb-4">Frontend</h3>

    <div className="flex flex-wrap gap-2">
      {frontendSkills.map((tech, key) => (
        <span
          key={key}
          className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
        >
          {tech.name}
        </span>
      ))}
    </div>
  </div>

</div>

<div className="grid grid-cols-1 md:grid-cols-2 gap-6">

  {/* Backend */}
  <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
    <h3 className="text-xl font-bold mb-4">Backend</h3>

    <div className="flex flex-wrap gap-2">
      {backendSkills.map((tech, key) => (
        <span
          key={key}
          className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition"
        >
          {tech.name}
        </span>
      ))}
    </div>
  </div>

  {/* Programming Languages */}
  <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
    <h3 className="text-xl font-bold mb-4">Programming Languages</h3>

    <div className="flex flex-wrap gap-2">
      {programmingLanguages.map((tech, key) => (
        <span
          key={key}
          className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 transition"
        >
          {tech.name}
        </span>
      ))}
    </div>
  </div>

</div>

{/* Tools Section */}
<div className="mt-6 rounded-xl p-6 hover:-translate-y-1 transition-all">
  <h3 className="text-xl font-bold mb-4">Tools & Technologies</h3>

  <div className="flex flex-wrap gap-2">
    {toolsAndTechnologies.map((tech, key) => (
      <span
        key={key}
        className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 transition"
      >
        {tech.name}
      </span>
    ))}
  </div>
</div>
</div>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
    <div className="p-6 rounded-xl  border-white/10 border hover:-translate-y-1 transition-all">
      <h3 className="text-xl font-bold mb-4">🎓Education</h3> 
      <ul className="list-disc list-inside text-gray-300 space-y-2">
        <li>
            <strong>Bachelor of Science in Computer Science</strong> - Daffodil institute of it (2016-2021)
        </li>
        <li>
            Relavant Coursework: Data Structures, Algorithms, Web Development, Database Management, Frontend Frameworks...
        </li>

      </ul>

    </div>
      <div className="p-6 rounded-xl  border-white/10 border hover:-translate-y-1 transition-all">
      <h3 className="text-xl font-bold mb-4">💼Work Experience</h3> 
      <div className="space-y-4 text-gray-300">
        <div>
             <h4 className="font-bold">
       LeoTech- full stack developer</h4> <br />
    <p className="text-sm text-gray-400 font-semibold">(06 Jun, 2023 - Continuing )</p>
    <br />
    <p>
         Developed and maintained full-stack web applications using React and Next.js to build modern, responsive user interfaces.  
    Built and integrated RESTful APIs using Node.js and Express.js for backend logic and data flow.  
    Implemented secure authentication using JWT for protected routes and user session management.  
    Designed and managed MongoDB databases with CRUD operations for efficient data handling.  
    Deployed and maintained applications on Vercel ensuring fast and reliable performance.  
    Collaborated using Git for version control and followed structured development practices.
    </p>
        </div>

      </div>

    </div>
   

 </div>

</div>
</section>
)
}
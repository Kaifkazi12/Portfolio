import { ArrowRight, Mail, Linkedin, Github } from "lucide-react";

const PROJECTS = [
  {
    title: "Sales Performance Dashboard",
    description: "Engineered an end-to-end interactive dashboard using the Kaggle Superstore dataset. Wrote complex SQL queries to extract and transform data, then built a multi-page Power BI report uncovering regional sales trends, profit margin breakdowns, and customer segment performance. Delivers actionable KPIs that help stakeholders make faster, data-driven decisions.",
    highlight: "120+ data points visualized across 4 interactive report pages.",
    tag: "Data Analytics",
    techStack: ["SQL", "Power BI", "Excel"],
    link: "#",
    theme: {
      text: "text-blue-400",
      border: "border-blue-500/30",
      bgSubtle: "bg-blue-500/10",
      shadow: "hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
      gradientBlob: "bg-blue-500/20"
    }
  },
  {
    title: "Food Merlin",
    description: "Designed and developed a full-featured food ordering web platform from scratch. Built a dynamic menu system with category filtering, a real-time cart engine, and a complete order management flow. Focused on clean UI and smooth user experience — making the ordering process fast and intuitive for end users.",
    highlight: "End-to-end ordering system with admin and user-side functionality.",
    tag: "Web Development",
    techStack: ["PHP", "MySQL", "HTML", "CSS"],
    link: "#",
    theme: {
      text: "text-orange-400",
      border: "border-orange-500/30",
      bgSubtle: "bg-orange-500/10",
      shadow: "hover:shadow-[0_0_30px_rgba(249,115,22,0.15)]",
      gradientBlob: "bg-orange-500/20"
    }
  },
  {
    title: "Laser Fencing IoT",
    description: "Designed and built a smart perimeter security system using laser beam sensors and microcontrollers. The system continuously monitors entry points and triggers instant alerts upon intrusion detection. Combines hardware programming with real-time logic to deliver a reliable, low-cost security solution for homes and small businesses.",
    highlight: "Real-time intrusion detection with automated alert system.",
    tag: "IoT & Hardware",
    techStack: ["IoT Sensors", "Arduino", "C++"],
    link: "#",
    theme: {
      text: "text-green-400",
      border: "border-green-500/30",
      bgSubtle: "bg-green-500/10",
      shadow: "hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]",
      gradientBlob: "bg-green-500/20"
    }
  },
  {
    title: "Food Ordering App",
    description: "Built a cross-platform mobile application for iOS and Android using Flutter. Features an elegant UI with smooth navigation, a browsable menu, cart functionality, and order tracking. Focused on delivering a native-quality experience on both platforms from a single codebase — clean, fast, and user-friendly.",
    highlight: "Single codebase deployed across both iOS and Android platforms.",
    tag: "Mobile Development",
    techStack: ["Flutter", "Dart"],
    link: "#",
    theme: {
      text: "text-purple-400",
      border: "border-purple-500/30",
      bgSubtle: "bg-purple-500/10",
      shadow: "hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]",
      gradientBlob: "bg-purple-500/20"
    }
  }
];

const SKILLS_CATEGORIES = [
  {
    title: "Data & Analytics",
    skills: ["Python", "Data Science", "Data Visualization", "Data Cleaning", "Machine Learning", "RDBMS", "Power BI", "Excel", "KPI Reporting", "Dashboard Design"],
    theme: { text: "text-blue-400", border: "border-blue-500/30", bg: "bg-blue-500/10", hover: "hover:border-blue-400 hover:text-blue-300" }
  },
  {
    title: "Programming Languages",
    skills: ["Python", "C Language", "Java", "Ruby", "JavaScript", "Dart", "PHP"],
    theme: { text: "text-orange-400", border: "border-orange-500/30", bg: "bg-orange-500/10", hover: "hover:border-orange-400 hover:text-orange-300" }
  },
  {
    title: "Web & Mobile Development",
    skills: ["Flutter", "PHP", "Core PHP", "HTML", "CSS", "Joomla", "Blockchain"],
    theme: { text: "text-purple-400", border: "border-purple-500/30", bg: "bg-purple-500/10", hover: "hover:border-purple-400 hover:text-purple-300" }
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "Kali Linux", "IoT", "Arduino", "DB Browser for SQLite", "VS Code"],
    theme: { text: "text-green-400", border: "border-green-500/30", bg: "bg-green-500/10", hover: "hover:border-green-400 hover:text-green-300" }
  },
  {
    title: "Certifications",
    skills: ["Python Basics — IIT Bombay", "Data Science Professional — IBM", "Google SEO Fundamentals", "JavaScript Basics"],
    theme: { text: "text-yellow-400", border: "border-yellow-500/30", bg: "bg-yellow-500/10", hover: "hover:border-yellow-400 hover:text-yellow-300" },
    isCertification: true
  },
  {
    title: "Soft Skills",
    skills: ["Analytical Thinking", "Team Collaboration", "Problem Solving", "Adaptability", "Attention to Detail"],
    theme: { text: "text-pink-400", border: "border-pink-500/30", bg: "bg-pink-500/10", hover: "hover:border-pink-400 hover:text-pink-300" }
  }
];

export default function Projects() {
  return (
    <section className="bg-[#121212] py-32 px-6 md:px-12 lg:px-24 text-white font-sans relative z-20">
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-16">
        
        {/* About Section */}
        <div className="mb-24 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-3 text-white">
                Turning Data into Decisions.
              </h2>
              <p className="text-xl md:text-2xl font-light text-blue-400 mb-10">
                Data Analyst · MCA Final Year · Physics Graduate
              </p>
              
              <div className="pl-6 border-l-4 border-blue-500/80 max-w-3xl">
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  I'm Mohammed Kaif Kazi — a data analyst with an unconventional origin story. I began with BSc Physics, where I developed a deep appreciation for patterns, precision, and analytical thinking. That same mindset led me to pursue MCA at LJ University — and into the world of data.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                  I specialize in transforming raw datasets into clean, actionable insights using SQL, Power BI, Excel, and Python. I don't just build dashboards — I build clarity.
                </p>
                <p className="text-xl font-medium italic text-blue-400">
                  "Physics taught me how to think. Data taught me what to build."
                </p>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="lg:col-span-4 flex flex-col gap-4 justify-center">
              <div className="rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/10 p-6 flex flex-col items-center justify-center text-center transition-all hover:bg-white/[0.05] hover:border-blue-500/30">
                <span className="text-4xl font-bold text-blue-400 mb-2">4+</span>
                <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">Projects Completed</span>
              </div>
              <div className="rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/10 p-6 flex flex-col items-center justify-center text-center transition-all hover:bg-white/[0.05] hover:border-orange-400/30">
                <span className="text-4xl font-bold text-orange-400 mb-2">5+</span>
                <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">Technical Skills</span>
              </div>
              <div className="rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/10 p-6 flex flex-col items-center justify-center text-center transition-all hover:bg-white/[0.05] hover:border-yellow-400/30">
                <span className="text-4xl font-bold text-yellow-400 mb-2">2</span>
                <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">Certifications</span>
              </div>
              <div className="rounded-2xl bg-blue-500/10 backdrop-blur-md border border-blue-500/30 p-6 flex flex-col items-center justify-center text-center transition-all hover:bg-blue-500/20">
                <span className="text-2xl font-bold text-blue-300 mb-2">1 Goal</span>
                <span className="text-sm font-medium text-blue-200/70 uppercase tracking-widest">Land a Data Analyst Role</span>
              </div>
            </div>
        </div>

        {/* Skills & Expertise Section */}
        <div className="mb-32">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12">Skills & Expertise</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SKILLS_CATEGORIES.map((category, idx) => (
                <div 
                  key={idx}
                  className="rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/10 p-6 transition-all"
                >
                  <h3 className={`text-xl font-semibold mb-6 tracking-tight ${category.theme.text}`}>{category.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`text-sm tracking-wide rounded border transition-colors duration-300 cursor-default
                          ${category.isCertification 
                            ? `px-4 py-2 font-medium w-full text-left ${category.theme.bg} ${category.theme.border} text-gray-200 ${category.theme.hover}`
                            : `px-3 py-1 font-medium bg-white/5 border-white/10 text-gray-300 ${category.theme.hover}`
                          }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12">Selected Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          {PROJECTS.map((project, idx) => (
            <div
              key={idx}
              className={`group relative rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/10 p-8 transition-all duration-500 hover:bg-white/[0.06] ${project.theme.shadow} hover:-translate-y-2 overflow-hidden flex flex-col justify-between`}
            >
              {/* Subtle background gradient blob */}
              <div className={`absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 ${project.theme.gradientBlob} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />
              
              <div className="relative z-10 flex flex-col h-full">
                
                {/* Tag Badge */}
                <span className={`inline-block self-start px-3 py-1 text-xs font-semibold tracking-wide rounded-full border ${project.theme.border} ${project.theme.text} ${project.theme.bgSubtle} mb-6`}>
                  {project.tag}
                </span>

                <h3 className="text-2xl font-semibold mb-4 tracking-tight">{project.title}</h3>
                
                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs font-medium tracking-wide rounded border border-white/10 bg-white/5 text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <p className="text-gray-400 text-base leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Highlight */}
                <div className={`p-4 rounded-xl border border-white/5 bg-white/[0.02] mb-8`}>
                   <p className={`text-sm font-medium ${project.theme.text}`}>✦ {project.highlight}</p>
                </div>

                {/* CTA */}
                <a href={project.link} className="inline-flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white transition-colors group/btn mt-auto">
                    View Project <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </a>

              </div>
            </div>
          ))}
        </div>

        {/* Footer / Contact Section */}
        <div className="border-t border-white/10 pt-16 pb-12 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold tracking-tight mb-2 text-white">Let's Connect</h2>
                <p className="text-gray-400">Open for opportunities and collaborations.</p>
            </div>
            <div className="flex items-center gap-6">
                <a 
                    href="mailto:kaziakaif23@gmail.com" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 text-gray-400 hover:text-white transition-colors group"
                    aria-label="Email"
                >
                    <div className="p-4 bg-white/5 rounded-full border border-white/10 group-hover:bg-blue-500/20 group-hover:border-blue-500/50 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all">
                        <Mail size={24} className="text-white" />
                    </div>
                </a>
                <a 
                    href="https://www.linkedin.com/in/kaif-kazi/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 text-gray-400 hover:text-white transition-colors group"
                    aria-label="LinkedIn"
                >
                    <div className="p-4 bg-white/5 rounded-full border border-white/10 group-hover:bg-blue-500/20 group-hover:border-blue-500/50 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all">
                        <Linkedin size={24} className="text-white" />
                    </div>
                </a>
                <a 
                    href="https://github.com/Kaifkazi12" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 text-gray-400 hover:text-white transition-colors group"
                    aria-label="GitHub"
                >
                    <div className="p-4 bg-white/5 rounded-full border border-white/10 group-hover:bg-blue-500/20 group-hover:border-blue-500/50 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all">
                        <Github size={24} className="text-white" />
                    </div>
                </a>
            </div>
        </div>
      </div>
    </section>
  );
}

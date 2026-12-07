import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
const projects = [
  {
    title: "Bookstore Website",
    description:
      "A modern online bookstore platform for browsing, searching, and purchasing books with a seamless user experience.",
    image: "/projects/project1.png",
    tags: ["React", "NodeJS","MongoDB", "CSS3"],
    link: "https://book-store-iota-tan-47.vercel.app",
    github: "https://github.com/anikegupta/BookStore",
  },
  {
    title: "Expense Tracker",
    description:
      "An expense tracking website that helps users manage finances and gain clear spending insights.",
    image: "/projects/project2.png",
    tags: ["Next.js", "React", "MongoDB", "CSS3"],
    link: "https://expense-tracker-next-i5e2-353h0ug5a-anikeguptas-projects.vercel.app",
    github: "https://github.com/anikegupta/Expense_Tracker_Next",
  },
  {
    title: "Weather Forecast",
    description:
      "A weather forecast website providing real-time weather updates and accurate forecasts.",
    image: "/projects/project3.png",
    tags: ["React", "CSS3", "FastAPI"],
    link: "https://mausam01.netlify.app",
    github: "https://github.com/anikegupta/WeatherApp",
  },
  {
    title: "Virtual Assistant",
    description:
      "An interactive virtual assistant website that simplifies everyday tasks through smart automation.",
    image: "/projects/project4.png",
    tags: ["Javascript", "HTML5", "CSS3"],
    link: "https://vercel.com/anikeguptas-projects/virtual-assistant-c26a",
    github: "https://github.com/anikegupta/virtual_assistant",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-10 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${
                15 + Math.random() * 20
              }s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-xl font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200 text-md">
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 ">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                  target="_blank" rel="noopener noreferrer"
                    href={project.link}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                  target="_blank" rel="noopener noreferrer"
                    href={project.github}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                   <a
                  target="_blank" rel="noopener noreferrer"
                    href={project.link}
                  >
                    <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                   
                  />
                  </a>
                  
                </div>
                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        
      </div>
    </section>
  );
};

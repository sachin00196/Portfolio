const Projects = () => {
  const projects = [
    {
      title: "Spotify Clone",
      description: "A music player web app built using React and Tailwind CSS.",
      tech: "React • Tailwind • JavaScript",
    },
    {
      title: "Todo App",
      description: "Task management app with local storage functionality.",
      tech: "React • CSS",
    },
    {
      title: "Portfolio Website",
      description: "Personal responsive developer portfolio with galaxy theme.",
      tech: "React • Tailwind",
    },
    {
      title: "Expense Tracker",
      description: "Personal responsive developer portfolio with galaxy theme.",
      tech: "React • Tailwind",
    },
    {
      title: "Portfolio Website",
      description: "Personal responsive developer portfolio with galaxy theme.",
      tech: "React • Tailwind",
    },
    {
      title: "Portfolio Website",
      description: "Personal responsive developer portfolio with galaxy theme.",
      tech: "React • Tailwind",
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 text-black dark:text-white">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          My <span className="text-purple-400">Projects</span>
        </h2>

        <p className="text-gray-700 dark:text-gray-400 mb-12">Some of my recent work</p>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/70 dark:bg-black/40 backdrop-blur-md border border-black/10 dark:border-purple-500/30 
                         rounded-2xl p-6 text-left
                         hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] 
                         hover:scale-105 transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-4 text-purple-300">
                {project.title}
              </h3>

              <p className="text-gray-700 dark:text-gray-400 mb-4">{project.description}</p>

              <p className="text-sm text-purple-400">{project.tech}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

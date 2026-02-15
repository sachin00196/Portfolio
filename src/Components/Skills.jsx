// Import all skill icons
import React from "react";
import htmlIcon from "../assets/htmlIcon.png";
import cssIcon from "../assets/cssIcon.png";
import jsIcon from "../assets/jsIcon.png";
import reactIcon from "../assets/reactIcon.png";
import tailwindIcon from "../assets/tailwindIcon.png";
import cppIcon from "../assets/cppIcon.png";
import nodeIcon from "../assets/nodeIcon.png";
import { motion } from "framer-motion";
import mongoIcon from "../assets/mongoIcon.png"; // small typo in name kept as per folder

const skills = [
  { name: "HTML", icon: htmlIcon },
  { name: "CSS", icon: cssIcon },
  { name: "JavaScript", icon: jsIcon },
  { name: "React", icon: reactIcon },
  { name: "Tailwind CSS", icon: tailwindIcon },
  { name: "C++", icon: cppIcon },
  { name: "Node.js", icon: nodeIcon },
  { name: "MongoDB", icon: mongoIcon },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative z-10 py-24 px-6 text-black dark:text-white bg-transparent"
    >
      <div className="max-w-6xl mx-auto text-center">
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          My <span className="text-purple-600">Skills</span>
        </h2>

        <p className="text-gray-700 dark:text-gray-400 mb-12">Technologies I work with</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              // LOGIC: First half starts -100px (Left), Second half starts 100px (Right)
              initial={{
                opacity: 0,
                x: index < skills.length / 2 ? -100 : 100,
              }}
              // Triggers every time the element enters the screen
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              // once: false ensures it re-animates on every scroll
              // amount: 0.2 triggers when 20% of the card is visible
              viewport={{ once: false, amount: 0.2 }}
              transition={{
                duration: 0.8,
                delay: (index % 4) * 0.1,
                ease: "easeOut",
              }}
              className="group border border-black/10 dark:border-purple-500/30 rounded-2xl p-6 
                 bg-white/70 dark:bg-black/40 backdrop-blur-md
                 hover:bg-purple-600/10 
                 hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] 
                 transition-all duration-300
                 active:scale-95 flex flex-col items-center cursor-pointer"
            >
              <img
                src={skill.icon}
                alt={skill.name}
                className="w-16 h-16 rounded mb-4 object-contain group-hover:grayscale-0 transition-all duration-500"
              />
              <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 group-hover:text-cyan-400 transition-colors">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

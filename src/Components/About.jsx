import { motion } from "framer-motion";
import { Code, Brain, Rocket, GraduationCap } from "lucide-react";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center px-6 py-24 text-black dark:text-white"
    >
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-16 items-center">
        {/* LEFT SIDE - TEXT CONTENT */}
        <div>
          <motion.h2
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-bold mb-8"
          >
            About <span className="text-purple-400">Me</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-800 dark:text-white leading-relaxed mb-6 text-xl"
          >
            I'm{" "}
            <span className="text-cyan-400 font-semibold">Sachin Kumar</span>, a
            passionate B.Tech CSE student and aspiring Software Developer. I
            love building interactive web applications and solving complex Data
            Structures & Algorithms problems.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-800 dark:text-white leading-relaxed text-xl"
          >
            Currently sharpening my development skills while training with
            NVIDIA, focusing on writing clean, scalable and efficient code.
          </motion.p>
        </div>

        {/* RIGHT SIDE - CARDS */}
        <div className="grid sm:grid-cols-2 gap-6">
          <InfoCard
            icon={<Code size={28} />}
            title="Full Stack Development"
            desc="Building responsive and modern web applications using React & Tailwind."
          />

          <InfoCard
            icon={<Brain size={28} />}
            title="Problem Solving"
            desc="Strong foundation in Data Structures & Algorithms using C++ & Java."
          />

          <InfoCard
            icon={<Rocket size={28} />}
            title="Growth Mindset"
            desc="Always learning new technologies and improving coding efficiency."
          />

          <InfoCard
            icon={<GraduationCap size={28} />}
            title="Education"
            desc="B.Tech in Computer Science & Engineering"
          />
        </div>
      </div>
    </section>
  );
};

const InfoCard = ({ icon, title, desc }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="bg-white/70 dark:bg-black/40 backdrop-blur-md border border-black/10 dark:border-purple-500/30 
               rounded-2xl p-6 
               hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] 
               transition duration-300"
  >
    <div className="text-purple-400 mb-4">{icon}</div>
    <h3 className="text-lg font-semibold mb-2 text-black dark:text-white">{title}</h3>
    <p className="text-gray-800 dark:text-white text-sm">{desc}</p>
  </motion.div>
);

export default About;

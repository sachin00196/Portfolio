import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import profile from "../assets/profile.png";
import resume from "../assets/resume.pdf";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
    >
      {/* 🌌 Background Layers */}
      <div className="absolute inset-0 -z-10 bg-space-gradient"></div>
      <div className="absolute inset-0 -z-10 stars"></div>

      {/* 🌠 Shooting Stars (Top Right → Bottom Left) */}
      <div className="shooting-star" style={{ top: "5%", right: "5%" }}></div>
      <div
        className="shooting-star delay-2"
        style={{ top: "15%", right: "20%" }}
      ></div>
      <div
        className="shooting-star delay-4"
        style={{ top: "35%", right: "10%" }}
      ></div>
      <div
        className="shooting-star delay-4"
        style={{ top: "15%", right: "30%" }}
      ></div>
      <div
        className="shooting-star delay-4"
        style={{ top: "15%", right: "40%" }}
      ></div>

      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT SIDE */}
        <div className="text-center md:text-left space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold leading-tight"
          >
            Hi, I'm <span className="text-cyan-400">Sachin</span>
          </motion.h1>

          {/* 🔥 Infinite Punch Line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-purple-300 `min-h-[40px]`"
          >
            <TypeAnimation
              sequence={[
                "Building Modern Web Experiences...",
                2000,
                "Crafting Interactive Interfaces...",
                2000,
                "Turning Ideas Into Code...",
                2000,
                "Building solutions, not just software...",
                2000,
                "Developer by logic. Creator by passion...",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </motion.div>

          <motion.a
            href={resume}
            download="resume.pdf"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.05 }}
            className="inline-block px-6 py-3 bg-cyan-500 hover:bg-purple-400 hover:text-black active:scale-95 transition rounded-xl font-semibold shadow-lg"
          >
            Download Resume
          </motion.a>
        </div>

        {/* RIGHT SIDE - FLOATING IMAGE */}
        <div className="flex justify-center">
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative"
          >
            {/* Glow Background */}
            <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-20 rounded-full"></div>

            {/* Profile Image */}
            <img
              src={profile}
              alt="Profile"
              className="relative w-72 h-72 md:w-96 md:h-96 object-cover hover:shadow-white translate-px rounded-full border-4 border-purple-400 shadow-xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

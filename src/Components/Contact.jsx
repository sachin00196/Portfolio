import { useRef, useState } from "react";
import robot from "../assets/robot.png";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Mail, Phone, Linkedin, Github } from "lucide-react";

const Contact = () => {
  const form = useRef(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    emailjs
      .sendForm(
        "service_triyftf", // your service ID
        "template_k6vppge", // your template ID
        form.current,
        "IyEJlPVbc9uOq_GZp", // your public key
      )
      .then(
        (result) => {
          console.log("SUCCESS:", result.text);
          setStatus("Message Sent Successfully ✅");
          setLoading(false);
          form.current.reset();
        },
        (error) => {
          console.log("ERROR:", error.text);
          setStatus("Failed to send message ❌");
          setLoading(false);
        },
      );
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center items-center px-6 text-black dark:text-white"
    >
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold mb-10 text-cyan-400"
      >
        Contact Me
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-10 w-full max-w-6xl">
        {/* LEFT SIDE - INFO */}
        <div className="flex justify-center relative">
          <div className="relative flex flex-col items-center">
            {/* Robot */}
            <motion.img
              src={robot}
              alt="robot"
              className="w-80 md:w-96 z-10 drop-shadow-[5px_5px_1px_grey] hover:drop-shadow-[5px_4px_1px_white]"
              animate={{ y: [0, 30, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            />

            {/* Ground Shadow */}
            <motion.div
              className="w-60 h-10 bg-black/40 blur-2xl rounded-full mt-4"
              animate={{ scale: [1, 0.8, 1] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            />
          </div>
        </div>

        {/* RIGHT SIDE - FORM */}
        <motion.form
          ref={form}
          onSubmit={sendEmail}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            required
            className="w-full p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-black dark:text-white focus:outline-none focus:border-cyan-400"
          />

          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
            className="w-full p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-black dark:text-white focus:outline-none focus:border-cyan-400"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
            className="w-full p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-black dark:text-white focus:outline-none focus:border-cyan-400"
          ></textarea>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-cyan-500 hover:bg-purple-500 transition rounded-lg font-semibold disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {status && (
            <p className="text-center mt-4 text-green-400">{status}</p>
          )}
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;

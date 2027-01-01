
"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-black py-20 text-white sm:py-28 lg:py-32"
    >
      <style jsx>{`
        @keyframes borderGlow {
          0% {
            border-color: rgba(180, 180, 180, 0.3);
            box-shadow: 0 0 0px rgba(200, 200, 200, 0);
          }
          50% {
            border-color: rgba(220, 220, 220, 0.8);
            box-shadow: 0 0 25px rgba(200, 200, 200, 0.4);
          }
          100% {
            border-color: rgba(180, 180, 180, 0.3);
            box-shadow: 0 0 0px rgba(200, 200, 200, 0);
          }
        }

        .glowing-border {
          animation: borderGlow 2.5s ease-in-out infinite;
        }
      `}</style>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-4xl text-center"
        >
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
            About <span className="text-white/90">Me</span>
          </h2>

          <div className="mx-auto mt-4 mb-8 h-0.5 w-20 bg-white/60" />

          <div className="glowing-border rounded-2xl border border-white/20 bg-black/80 p-6 shadow-xl backdrop-blur-sm sm:p-8 lg:p-10">
            <div className="space-y-6 text-left text-base leading-relaxed text-white/80 sm:text-lg">
              <p>
                Hi! I&apos;m{" "}
                <strong className="text-white">
                  Einon Cris O. Alcantara
                </strong>
                , a Computer Science graduate from Cavite State University –
                Cavite City Campus with a strong interest in full stack development. 
                I enjoy building practical, user-centered
                applications, developing responsive interfaces, and creating
                reliable backend solutions.
              </p>

              <p>
                I&apos;ve gained hands-on experience through internships,
                online community contributions, bootcamp training, and
                personal projects. Throughout these experiences, I&apos;ve
                worked on developing web applications and implementing
                features involving{" "}
                <strong className="text-white">
                  RESTful APIs, authentication and authorization, database
                  integration, Role-Based Access Control (RBAC), analytics,
                  file management, and AI-powered features.
                </strong>
              </p>

              <p>
                I&apos;m open to entry-level opportunities across various{" "}
                <strong className="text-white">
                  Software Development roles
                </strong>
                , including{" "}
                <strong className="text-white">Frontend Development</strong>,{" "}
                <strong className="text-white">Backend Development</strong>,{" "}
                <strong className="text-white">Full-Stack Development</strong>
                , <strong className="text-white">API Integration</strong>,
                and other related IT positions. I&apos;m eager to contribute
                to a team, learn from experienced developers, and continuously
                improve my technical skills. My long-term goal is to grow into
                a well-rounded{" "}
                <strong className="text-white">Software Engineer</strong>.
                I&apos;m available to start as soon as possible.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function NotFoundContent() {
  const container = {
    hidden: { opacity: 1, scale: 0 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        delayChildren: 0.1,
        staggerChildren: 0.15,
      },
    },
  };

  return (
    <main>
      <div className="container err__container">

        <motion.h1
          className="body-l err__heading"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1,
            ease: "anticipate",
          }}
        >
          I don't know why you're here... so let me help.
        </motion.h1>

        <motion.div
          className="err__btn-wrapper"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <Link
            href="/contact"
            className="btn btn--primary"
          >
            Get in Touch
          </Link>

          <Link
            href="/portfolio"
            className="btn btn--secondary"
          >
            Projects
          </Link>

          <Link
            href="/about"
            className="btn btn--secondary"
          >
            My Story
          </Link>

          <Link
            href="/"
            className="btn btn--secondary"
          >
            Back Home
          </Link>
        </motion.div>

      </div>
    </main>
  );
}

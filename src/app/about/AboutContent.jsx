
"use client";

import { motion } from "framer-motion";
import Card from "@/components/Card";
import OtherProject from "@/components/OtherProject";

export default function AboutContent() {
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

  const item = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <div data-scroll-section>
      <div className="container container__padding-block">

        <motion.h1
          className="about__heading"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 1,
            ease: "anticipate",
          }}
        >My Journey as a Web Developer in New Delhi</motion.h1>

        <motion.section
          className="side-by-side"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="side-by-side__content"
            variants={item}
          >
            <p className="side-by-side__paragraph">
              I am Dilip Kumar, a web developer based in Delhi,
              India. My journey in web development is driven by
              curiosity, continuous learning, and a passion for
              solving real-world problems.
            </p>

            <p className="side-by-side__paragraph">
              Apart from coding, I enjoy psychology books,
              chess, and football. I also value collaboration,
              cultural exchange, and personal development.
            </p>
          </motion.div>

          <motion.img
            src="/assets/dilip.jpg"
            alt="Dilip Kumar, web developer"
            className="side-by-side__img"
            variants={item}
          />
        </motion.section>

        <section className="career-path">
          <Card
              year="2019"
              text="First freelance job in 2019: NLP Minerals Pvt. Ltd. Started my career as a freelance web developer in India. Provided a custom web solution, which helped me improve my technical and client communication skills."
            />
            <Card
              year="2021"
              text="International Breakthrough – MPAA Performing Arts Academy. I made the official website for MPAA using WordPress, WooCommerce, and the Essential Theme. Opened doors for working together on a global scale and showed off skills in e-commerce and education platforms."
            />
            <Card
              year="2022"
              text="Full-Time Job at Taknik Bharti I joined Taknik Bharti as a web developer, where I learned a lot by working in a fast-paced professional setting."
            />
            <Card
              year="2022"
              text="Government Project – Pradhanmantri Sangrahalaya Helped make the official website for the Pradhanmantri Sangrahalaya, a national museum about India's Prime Ministers. Learned how important reliability and impact are in web solutions for the public sector."
            />
            <Card
              year="2023"
              text="Ramen Paul on Modern Frontend Development I made my first React website, which helped me get better at JavaScript, UI/UX, and modern frontend frameworks."
            />
            <Card
              year="2023"
              text="Paramarsh – IT Solutions Provider At Paramarsh, I work with talented teams on a variety of projects and use the knowledge I've gained over the years."
            />
            <Card
              year="2025"
              text="I just finished my time at Paramarsh and am now actively looking for new freelance projects and job openings where I can use my creativity, dependability, and technical skills."
            />
        </section>

        <section className="more-projects">

          <motion.div
            className="more-projects__header"
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{
              once: true,
              margin: "-50px 0px 0px 0px",
            }}
            transition={{
              duration: 1,
              ease: "anticipate",
            }}
          >
            <h2 className="more-projects__header-heading">In addition to my job</h2>
            <p className="more-projects__header-text">
                Playing music, video games, and reading all help me see things
                in new ways and come up with new ideas. As "curiousdilip," I can
                learn, contribute, and connect with other people who are
                interested in open source and technology. You can talk to me
                about code, ideas, or working together on Telegram or by email.
            </p>
          </motion.div>

          <div className="more-projects__projects">

            <motion.h3
              className="more-projects__projects-heading"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{
                once: true,
                margin: "-50px 0px 0px 0px",
              }}
              transition={{
                duration: 1,
                ease: "anticipate",
              }}
            >
              Important Projects and Milestones:
            </motion.h3>
<OtherProject
  heading="Paly Choirs | Palo Alto High School Choral Program"
  text="Rebuilt the web presence for an 80-year-old California choral program and its 501(c)(3) booster organization from the ground up, engineering modular templates for seven ensembles, concert ticketing, and donor workflows while achieving a 95+ Lighthouse score."
/>
          <OtherProject
                heading="MPAA - Performing Arts Academy"
                text="I used WordPress, WooCommerce, and the Essential Theme to make the MPAA - Performing Arts Academy's official website. The site promotes MPAA's flagship 3-Year BA (Hons) Musical Theatre Performance Degree, which has strong ties to the industry and a high rate of graduates finding work."
              />
           
          </div>
        </section>

      </div>
    </div>
  );
}
